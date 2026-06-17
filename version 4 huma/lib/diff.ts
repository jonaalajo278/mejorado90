// Diff simple a nivel de palabras (basado en LCS) para resaltar
// qué partes del texto humanizado son nuevas/diferentes respecto
// al texto original.

export interface DiffToken {
  text: string;
  changed: boolean;
}

function tokenize(text: string): string[] {
  // Separa por espacios pero conserva los espacios como tokens
  // para poder reconstruir el texto exactamente.
  return text.match(/\S+|\s+/g) || [];
}

export function diffWords(original: string, modified: string): DiffToken[] {
  const a = tokenize(original);
  const b = tokenize(modified);

  const n = a.length;
  const m = b.length;

  // Tabla LCS
  const dp: number[][] = Array.from({ length: n + 1 }, () =>
    new Array(m + 1).fill(0)
  );

  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      if (a[i] === b[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  // Reconstruir resultado recorriendo b, marcando lo que coincide
  const result: DiffToken[] = [];
  let i = 0;
  let j = 0;

  while (i < n && j < m) {
    if (a[i] === b[j]) {
      result.push({ text: b[j], changed: false });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      // palabra eliminada del original, la saltamos (no aparece en b)
      i++;
    } else {
      // palabra nueva/cambiada en el texto humanizado
      result.push({ text: b[j], changed: true });
      j++;
    }
  }

  while (j < m) {
    result.push({ text: b[j], changed: true });
    j++;
  }

  // Fusionar tokens consecutivos con el mismo estado (mejora legibilidad)
  const merged: DiffToken[] = [];
  for (const token of result) {
    const last = merged[merged.length - 1];
    if (last && last.changed === token.changed) {
      last.text += token.text;
    } else {
      merged.push({ ...token });
    }
  }

  return merged;
}

import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import TheoryPanel from '../panels/TheoryPanel';

const TEST_MD = `# Titulo

| Col A | Col B |
| ----- | ----- |
| 1     | 2     |

\`\`\`sql
SELECT * FROM users WHERE id = 1;
\`\`\`

<script>alert('xss')</script>
<img src="x" onerror="alert('xss')" />
`;

describe('TheoryPanel', () => {
  it('renderiza tablas GFM y highlight en bloques SQL', () => {
    const html = renderToStaticMarkup(<TheoryPanel content={TEST_MD} />);
    expect(html).toContain('<table>');
    expect(html).toContain('hljs');
    expect(html).toContain('language-sql');
  });

  it('no ejecuta HTML crudo del contenido', () => {
    const html = renderToStaticMarkup(<TheoryPanel content={TEST_MD} />);
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<img');
  });

  it('muestra placeholder sin contenido', () => {
    const html = renderToStaticMarkup(<TheoryPanel />);
    expect(html).toContain('Selecciona una unidad');
  });
});

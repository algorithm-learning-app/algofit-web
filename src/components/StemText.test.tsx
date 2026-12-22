import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import StemText from './StemText';

test('**굵게**와 `코드`를 변환하고 나머지는 그대로 둔다', () => {
  const { container } = render(<StemText text="**합**은 `a * b` 이고 2 ** 3 <b>" />);
  expect(container.innerHTML).toBe(
    '<strong>합</strong>은 <code>a * b</code> 이고 2 ** 3 &lt;b&gt;',
  );
});

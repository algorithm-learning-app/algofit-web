/** 문제 지문용 경량 마크다운: `**굵게**`, `` `코드` `` 만 지원. 모바일 StemText 와 같은 규칙. */
export default function StemText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|`[^`]+`)/).map((part, i) => {
        if (i % 2 === 0) return part;
        return part.startsWith('**') ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          <code key={i}>{part.slice(1, -1)}</code>
        );
      })}
    </>
  );
}

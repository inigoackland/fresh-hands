export function PatentFigure({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 900 1280"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="AURA cross-section illustration"
    >
      <g fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
        <path d="M 232 90 L 232 1020 L 198 1020 L 198 1055 L 232 1055 L 232 1175" />
        <path d="M 378 320 L 378 272 L 412 272 L 412 918 C 412 955 428 972 460 972 L 592 972 C 624 972 640 955 640 918 L 640 272 L 674 272 L 674 320" />
        <rect x={412} y={428} width={22} height={58} />
        <rect x={618} y={428} width={22} height={58} />
        <g strokeWidth={1.4} opacity={0.55}>
          <path d="M 434 448 L 495 512" />
          <path d="M 434 458 L 512 524" />
          <path d="M 434 470 L 528 518" />
          <path d="M 618 448 L 557 512" />
          <path d="M 618 458 L 540 524" />
          <path d="M 618 470 L 524 518" />
        </g>
        <g strokeWidth={2.4}>
          <path d="M 498 110 C 500 230 496 340 494 420" />
          <path d="M 562 140 C 558 260 556 360 556 440" />
          <path d="M 494 420 Q 488 460 482 500" />
          <path d="M 556 440 Q 564 475 570 510" />
          <path d="M 482 500 Q 476 530 474 565 Q 475 585 485 590 Q 495 585 496 565 L 499 510" />
          <path d="M 509 512 Q 507 555 506 598 Q 507 618 517 622 Q 528 618 528 595 L 527 513" />
          <path d="M 538 513 Q 537 560 538 612 Q 540 634 551 634 Q 562 628 560 608 L 559 513" />
          <path d="M 570 510 Q 573 550 576 585 Q 578 602 586 604 Q 594 598 592 578 L 587 515" />
        </g>
      </g>
    </svg>
  );
}

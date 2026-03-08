export default function Logo({ size = "default" }: { size?: "small" | "default" | "large" }) {
    const heights = { small: 24, default: 40, large: 64 };
    const h = heights[size];

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 400 80"
            fill="none"
            height={h}
            className="block"
        >
            <g stroke="#ffffff" strokeWidth="2" strokeLinecap="square">
                {/* Sigil Mark */}
                <polygon points="10,40 25,10 40,40 25,70" />
                <line x1="15" y1="25" x2="35" y2="25" />
                <line x1="15" y1="55" x2="35" y2="55" />
                <line x1="25" y1="10" x2="25" y2="70" />
                <line x1="10" y1="40" x2="40" y2="40" />
                <polygon points="17,40 25,20 33,40 25,60" />

                {/* V */}
                <line x1="60" y1="25" x2="70" y2="55" />
                <line x1="80" y1="25" x2="70" y2="55" />
                {/* O */}
                <rect x="86" y="25" width="18" height="30" />
                {/* I */}
                <line x1="115" y1="25" x2="115" y2="55" />
                <line x1="110" y1="25" x2="120" y2="25" />
                <line x1="110" y1="55" x2="120" y2="55" />
                {/* D */}
                <line x1="128" y1="25" x2="128" y2="55" />
                <line x1="128" y1="25" x2="142" y2="25" />
                <line x1="128" y1="55" x2="142" y2="55" />
                <line x1="142" y1="25" x2="148" y2="35" />
                <line x1="148" y1="35" x2="148" y2="45" />
                <line x1="148" y1="45" x2="142" y2="55" />
                {/* F */}
                <line x1="158" y1="25" x2="158" y2="55" />
                <line x1="158" y1="25" x2="176" y2="25" />
                <line x1="158" y1="39" x2="172" y2="39" />
                {/* R */}
                <line x1="184" y1="25" x2="184" y2="55" />
                <line x1="184" y1="25" x2="198" y2="25" />
                <line x1="198" y1="25" x2="200" y2="32" />
                <line x1="200" y1="32" x2="198" y2="39" />
                <line x1="184" y1="39" x2="198" y2="39" />
                <line x1="192" y1="39" x2="202" y2="55" />
                {/* A */}
                <line x1="210" y1="55" x2="220" y2="25" />
                <line x1="220" y1="25" x2="230" y2="55" />
                <line x1="214" y1="43" x2="226" y2="43" />
                {/* M */}
                <line x1="238" y1="55" x2="238" y2="25" />
                <line x1="238" y1="25" x2="250" y2="42" />
                <line x1="250" y1="42" x2="262" y2="25" />
                <line x1="262" y1="25" x2="262" y2="55" />
                {/* E */}
                <line x1="272" y1="25" x2="272" y2="55" />
                <line x1="272" y1="25" x2="290" y2="25" />
                <line x1="272" y1="39" x2="286" y2="39" />
                <line x1="272" y1="55" x2="290" y2="55" />
            </g>
        </svg>
    );
}

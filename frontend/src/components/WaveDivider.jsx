
const WaveDivider = ({ color = '#25a14f', flip = false }) => {
    return (
        <div
            style={{
                overflow: 'hidden',
                lineHeight: 0,
                transform: flip ? 'rotate(180deg)' : 'none',
            }}
        >
            <svg
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
                style={{
                    position: 'relative',
                    display: 'block',
                    width: 'calc(100% + 1.3px)',
                    height: '60px', 
                }}
            >
                <path
                    d="M 0,50 Q 300,0 600,50 T 1200,50 L 1200,100 L 0,100 Z"
                    style={{ fill: color }}
                />
            </svg>
        </div>
    );
};

export default WaveDivider;

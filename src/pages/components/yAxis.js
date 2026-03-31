


function YAxis(props){
    const { yScale, height, axisLable } = props;
    if(yScale){
        const ticks = yScale.ticks(10);
        return (
            <g>
                <line x1={0} y1={0} x2={0} y2={height} stroke="black" />
                {ticks.map((t, i) => (
                    <g key={i} transform={`translate(0, ${yScale(t)})`}>
                        <line x2={-6} stroke="black" />
                        <text
                            x={-10}
                            dy="0.32em"
                            style={{ textAnchor: 'end', fontSize: '10px' }}
                        >
                            {t}
                        </text>
                    </g>
                ))}
                {/* axis label */}
                <text
                    style={{ textAnchor: 'end', fontSize: '15px' }}
                    transform={`translate(20, 0)rotate(-90)`}
                >
                    {axisLable}
                </text>
            </g>
        )
    } else {
        return <g></g>
    }

}

export default YAxis
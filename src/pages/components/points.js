function Points(props) {
    const {
        data,
        xScale,
        yScale,
        height,
        width,
        selectedStation,
        setSelectedStation,
        setTooltipX,
        setTooltipY,
        setTooltipDatum
    } = props;

    const getColor = (selectedStation, station) => {
        return station === selectedStation ? 'red' : 'steelblue';
    }

    const getRadius = (selectedStation, station) => {
        return station === selectedStation ? 10 : 5;
    }

    const handleMouseEnter = (station, event, d) => {
        setSelectedStation(station);
        if (event) {
            setTooltipX(event.pageX);
            setTooltipY(event.pageY);
        }
        setTooltipDatum(d);
    }

    const handleMouseOut = () => {
        setSelectedStation(null);
        setTooltipX(null);
        setTooltipY(null);
        setTooltipDatum(null);
    }
    //Note: 
    //the if(data){...} means when data is not null, the component will return the points; otherwise, it returns <g></g>
    //we use the if ... else ... in this place so that the code can work with the SSR in Next.js;
    if(data){
        return (
            <g>
                {/* yellow background when a point is selected */}
                {selectedStation && (
                    <rect
                        x={0}
                        y={0}
                        width={width}
                        height={height}
                        fill="yellow"
                        opacity={0.4}
                        pointerEvents="none"
                    />
                )}

                {data.map((d, i) => (
                    <circle
                        key={i}
                        cx={xScale(d.tripdurationS)}
                        cy={yScale(d.tripdurationE)}
                        r={getRadius(selectedStation, d.station)}
                        fill={getColor(selectedStation, d.station)}
                        onMouseEnter={(event) => handleMouseEnter(d.station, event, d)}
                        onMouseOut={handleMouseOut}
                    />
                ))}
            </g>
        )
    } else {
        return <g></g>
    }
}

export default Points
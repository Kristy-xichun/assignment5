function Bars(props) {
    const {data, xScale, yScale, height, selectedStation, setSelectedStation} = props;

    const getColor = (selectedStation, station) => {
        return station === selectedStation ? 'red' : 'steelblue';
    }

    const handleMouseEnter = (station) => {
        setSelectedStation(station);
    }

    const handleMouseOut = () => {
        setSelectedStation(null);
    }

    //Note: 
    //the if(data){...} means when data is not null, the component will return the bars; otherwise, it returns <g></g>
    //we use the if ... else ... in this place so that the code can work with the SSR in Next.js;
    if(data){
        return (
            <g>
                {data.map((d, i) => (
                    <rect
                        key={i}
                        x={xScale(d.station)}
                        y={yScale(d.start)}
                        width={typeof xScale.bandwidth === 'function' ? xScale.bandwidth() : 0}
                        height={height - yScale(d.start)}
                        fill={getColor(selectedStation, d.station)}
                        onMouseEnter={() => handleMouseEnter(d.station)}
                        onMouseOut={handleMouseOut}
                    />
                ))}
            </g>
        )
    } else {
        return <g></g>
    }
}

export default Bars
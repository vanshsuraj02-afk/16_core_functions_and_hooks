export  async function GET(request,{params}){
    const currentTime = new Date();

    const {format} = params;

    const data = {
        timestamp: currentTime.toISOString(),
        readable: currentTime.toLocaleTimeString(),
        unix: currentTime.getTime(),
        requestId : Math.random().toString(36).substring(2, 15),
        format: format,
        serverTime: Date.now()
    }

    // add diff response based on format
    switch (format) {
        case "utc":
            data.timestamp = currentTime.toUTCString();
            break;
        case "local":
            data.timestamp = currentTime.toLocaleString();
            break;
        case 'iso':
            data.timestamp = currentTime.toISOString();
            break;
        default:
            data.timestamp = currentTime.toTimeString();
    }

    return new Response(JSON.stringify(data), {
        headers: {
            "Content-Type": "application/json"
        }
    });

}
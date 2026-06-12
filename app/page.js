import Image from "next/image";
import {redirect} from "next/navigation";

export default async function Home() {
    // const response = await fetch("http://localhost:3000/api/timer",{
    //     cache: "force-cache"
    // });
    // const response = await fetch("http://localhost:3000/api/timer",{
    //     next:{revalidate: 10}
    // });
    // const data = await response.json();
    const isLoggedIn = true;
    if(isLoggedIn) {
        return redirect("/login");
    }
    const [fresh, cached, revalidated] = await Promise.all([
        // always fresh
        fetch("http://localhost:3000/api/timer/utc", {
            cache: "no-store"
        }).then(res => res.json()),

        // always cached
        fetch("http://localhost:3000/api/timer/iso", {
            cache: "force-cache"
        }).then(res => res.json()),

        // revalidate every 10 seconds
        fetch("http://localhost:3000/api/timer/local", {
            next: { revalidate: 10 }
        }).then(res => res.json())
    ])

  return (
    <>
        {/*<div>*/}
        {/*    <h1>Basic Timer (Default Behaviour)</h1>*/}
        {/*    <p>Time : {data.readable}</p>*/}
        {/*    <p>Request ID : {data.requestId}</p>*/}
        {/*    <p> Refresh the page - notice the request ID might stay the same!</p>*/}
        {/*</div>*/}
        // ui for comparison of three
        <div className={"container"}>
            <div className={"card border border-red shadow-sm"}>
                <h2>Fresh (no-store)</h2>
                <p>Time : {fresh.readable}</p>
                <p>Request ID : {fresh.requestId}</p>
                <p>Always fresh - no caching</p>
            </div>
            <div className={"card border border-blue shadow-sm"}>
                <h2>Cached (force-cache)</h2>
                <p>Time : {cached.readable}</p>
                <p>Request ID : {cached.requestId}</p>
                <p>Always cached - no revalidation</p>
            </div>
            <div className={"card border border-green shadow-sm"}>
                <h2>Revalidated (revalidate: 10s)</h2>
                <p>Time : {revalidated.readable}</p>
                <p>Request ID : {revalidated.requestId}</p>
                <p>Revalidates every 10 seconds</p>
            </div>
        </div>

    </>
  );
}

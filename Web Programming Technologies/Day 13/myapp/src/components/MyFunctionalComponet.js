function MyFunctionComponent(props){
    return(
        <div>
            <h1>Hello from functional component---{props.id}---&gt;{props.name}</h1>
        </div>
    )
}

export const Test=function(){
    return(
        <h2>Hello form test</h2>
    )
}

export default MyFunctionComponent;
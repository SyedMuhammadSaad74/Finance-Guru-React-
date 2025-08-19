function Button({label , borderColor , bgColor}){
    return(
        <button className={`border ${borderColor ? borderColor :"border-blue-400"} ${bgColor ? bgColor :"bg-slate-700 text-slate-200" }  hover:bg-cyan-600 cursor-pointer rounded-md p-2 px-4 m-0 font-bold`}>{label}</button>
    );
}
export default Button;
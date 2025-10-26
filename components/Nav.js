import Link from "next/link";

export default function Nav(){
    return(
        <nav className="">
            <Link href="/">
                <button>Squadron Quotes</button>
            </Link>
            <ul>
                <Link href={"/auth/login"}>
                <a>Join Now</a>
                </Link>
            </ul>
        </nav>
    );
}
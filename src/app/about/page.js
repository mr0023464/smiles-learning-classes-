export default function About() {
    return ( <
        main className = "min-h-screen bg-gray-50" > { " " } { /* About Section */ } { " " } <
        section className = "max-w-6xl mx-auto px-6 py-16" > { " " } { /* Heading */ } { " " } <
        div className = "text-center mb-12" >
        <
        h1 className = "text-4xl font-bold text-gray-800" > About Us < /h1>{" "} <
        p className = "mt-3 text-gray-600" >
        Learn more about our website and what we do . { " " } <
            /p>{" "} <
            /div>{" "} { /* About Content */ } { " " } <
            div className = "grid grid-cols-1 md:grid-cols-2 gap-10 items-center" > { " " } { /* Left Side */ } { " " } <
            div className = "bg-white p-8 rounded-xl shadow-sm" >
            <
            h2 className = "text-2xl font-semibold text-gray-800 mb-4" >
            Who We Are { " " } <
            /h2>{" "} <
            p className = "text-gray-600 leading-7" >
            We are a team of passionate developers who love creating modern
        and useful digital solutions.Our goal is to build simple, reliable and user - friendly websites and applications. { " " } <
        /p>{" "} <
        p className = "text-gray-600 leading-7 mt-4" >
        We believe that technology should be simple, useful and accessible to everyone. { " " } <
        /p>{" "} <
        /div> { /* Right Side */ } { " " } <
        div className = "bg-white p-8 rounded-xl shadow-sm" >
        <
        h2 className = "text-2xl font-semibold text-gray-800 mb-4" >
        What We Do { " " } <
        /h2>{" "} <
        ul className = "space-y-4 text-gray-600" >
        <
        li > ✓Web Development < /li> <li> ✓AI & amp; Machine Learning </li > { " " } <
        li > ✓Modern UI Design < /li> <li> ✓Responsive Websites </li > { " " } <
        li > ✓Digital Solutions < /li>{" "} <
        /ul>{" "} <
        /div>{" "} <
        /div> { /* Mission */ } { " " } <
        div className = "mt-10 bg-blue-600 text-white p-8 rounded-xl text-center" >
        <
        h2 className = "text-2xl font-semibold" > Our Mission < /h2>{" "} <
        p className = "mt-3 max-w-3xl mx-auto leading-7 text-blue-100" >
        Our mission is to use technology to create meaningful, simple and innovative solutions that make everyday work easier. { " " } <
        /p>{" "} <
        /div>{" "} <
        /section>{" "} <
        /main>
    );
}
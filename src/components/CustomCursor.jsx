import { useRef, useEffect }  from "react"
import { gsap } from "gsap";

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const cursorBorderRef = useRef(null);

    {/* hide  cursor on mobile */}
    const isMobile = typeof window !== 'undefined' && 
    window.matchMedia("(max-width:768px)").matches;

    if(isMobile){
        return null;
    }

    useEffect(() => {
        //get cursor elements
        const cursor = cursorRef.current;
        const cursorBorder = cursorBorderRef.current;

        //initial position off-screen //

        gsap.set([cursor, cursorBorder], {x: -50, y: -50});


        //variables for cursor position with different speeds

        const xTo = gsap.quickTo(cursor, "x", {duration:0.2, ease:"power3.out"});

        const yTo = gsap.quickTo(cursor, "y", {duration:0.2, ease:"power3.out"});

        const xToBorder = gsap.quickTo(cursorBorder, "x", {duration:0.9, ease:"power.out"});

        const yToBorder = gsap.quickTo(cursorBorder, "y", {duration:0.9, ease:"power3.out"});


        //mouse move handler
        const moveHandler = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);

            xToBorder(e.clientX);
            xToBorder(e.clientY);

        }

        //add mouse eventListener

        window.addEventListener("mousemove", moveHandler);

        //add click animation

        document.addEventListener("mousedown", () => {
            gsap.to([cursorBorder, cursor], {scale:0.75, duration:0.3,});
        })


        document.addEventListener("mouseup", () => {
            gsap.to([cursorBorder, cursor], {scale:1, duration:0.3,});
        })

    }, []);


  return (
    <>
    <div 
    ref={cursorRef} 
    className="fixed top-0 left-0 w-[20px] h-[20px] bg-white rounded-full pointer-events-none z-[999] mix-blend-difference"/>
    
    
    
    <div
    ref={cursorBorderRef}
    className="fixed top-0 left-0 w-[40px] h-[40px] border border-white rounded-full pointer-events-none z-[999] mix-blend-difference opacity-50"
    />
    </>
  )
}

export default CustomCursor
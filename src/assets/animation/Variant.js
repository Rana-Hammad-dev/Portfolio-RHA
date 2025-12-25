export const variant = {
    starting: (customValue) => ({
        opacity: 0,
        x: window.innerWidth > 770 ? customValue.x : -100,
        y: window.innerWidth > 770 ? customValue.y : -100
    })
    ,
    ending: (customValue) => ({
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
            ease: "easeIn",
            duration:window.innerWidth>770 ?customValue.duration:.2
        }
    }),

}
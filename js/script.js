// ============================================
// Under the Same Sky
// Starfield Configuration
// ============================================

(async () => {

    await tsParticles.load({

        id: "tsparticles",

        options: {

            background: {

                color: {

                    value: "transparent"

                }

            },

            fpsLimit:60,

            particles:{

                number:{
                    value:180
                },

                color:{
                    value:[
                        "#ffffff",
                        "#ffe29c",
                        "#9ecbff"
                    ]
                },

                size:{
                    value:{
                        min:1,
                        max:3
                    }
                },

                opacity:{
                    value:{
                        min:.2,
                        max:1
                    },
                    animation:{
                        enable:true,
                        speed:.4
                    }
                },

                move:{
                    enable:true,
                    speed:.08
                }

            }

        }

    });

})();

// ============================================
// Under the Same Sky
// Constellation Engine
// ============================================

// =========================================================
// Memories
// =========================================================

const memories = [

{

title:"Garlic & Soy",

message:`

There was something oddly comforting
about watching you order the same lunch
over and over again.

Tapa.

Rice. Minsan half-rice.

Toyo.

Tustadong bawang.

It wasn't about the food.

It became one of those little routines
that quietly became "us."

Back then,
I never imagined that one day
I'd miss something as ordinary
as watching you buy your lunch.

`,

x:25.63,

y:17

},

{
title:"S.T.B.",

message:`

Your love for spaghetti has always made me smile.

Whether luto ng mama mo or sa Jollibee,

you never got tired of it.

Even 'yong tteok sa tteokbokki.

Even bagoong on its own.

Somehow these foods you have always liked,
are the same things that remind me of you.

`,

x:30,
y:22

},

{
title:"Goal Digger",

message:`

You're always planning years ahead.

Dreams mo.

Goals mo.

Future mo.

But whenever we'd travel,
or prepare for something big,
you'd somehow leave the checklists to me.

Weirdly, but I secretly loved that.

It made me feel like
I was helping carry a tiny piece
of making your dreams
come true.

`,

x:69.2,
y:29.5

},

{
title:"Thor's",

message:`

You are always in your "flow-state"
whenever you talked about Marvel.

I loved asking questions.

Not because I didn't know...

but because I loved seeing
how excited you became while talking about it.

Sometimes I'd secretly read about MCU
just so I could surprise you.

Seeing your smile
was worth every spoiler.

`,

x:57.85,
y:53.51

},

{
title:"Groover",

message:`

You once told me
someone said you had the groove
but not always the steps.

I still remember you recording yourself dancing
just to make a difficult day feel lighter.

I hope you never stop dancing.

Not because you have to be perfect...

but because happiness
has never needed perfect choreography.

`,

x:50,
y:45

},

{
title:"Gulay at Sabaw",

message:`

There were vegetables
you never really liked.

Sayote.

Patola.

Upo.

But whenever I ate them,
you'd always try at least a little.

Maybe it was only a spoonful.

Maybe just the soup.

To anyone else,
wala lang 'yon.

Pero para sa 'kin...

it always looked like love.

`,

x:39,
y:33

},

{
title:"The Photographer's Eye",

message:`

You always said
you didn't have a photographer's eye.

I never believed that.

Because every day,
I've watched you notice things
most people overlook.

Your students.

Your family.

Me.

Maybe photography
was never about owning a DSLR.

Because you've been seeing beauty all along.

`,

x:44.65,
y:39.4

},

{
title:"Fortnight",

message:`

You crossed an ocean.

Lived simply.

Worked tirelessly.

Helped your family.

Even remembered to take care of me.

There are sacrifices
people will never fully see.

But I see them.

And I'll never stop being grateful
for everything you've quietly carried.

`,

x:63.3,
y:77

},

{
title:"Down the Drain",

message:`

There were days
when your silence felt longer
than either of us wanted.

But I learned something.

Silence
it isn't always distance.

Sometimes...

it's just exhaustion.

Santi, thank you
for continuing to choose us
even on your hardest days.

`,

x:61,
y:47

},

{
title:"December's Light",

message:`

I hope one day

you'll look back at all of this—

the homesickness,

the sacrifices,

the uncertainty,

the endless work—

and realize...

you made it.

Not because everything became easy.

But because you never stopped becoming
the teacher,
the son,
the partner,
and the person
you dreamed of being.

I'll always believe in you.

Always.

Happy Birthday, Santi.

❤️

`,

x:60,
y:63

}

];
// =========================================================
// Van Gogh Brush Stroke Generator
// =========================================================

const windLayer = document.querySelector(".wind-layer");

for(let i=0;i<40;i++){

    const svg = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg"
    );

    svg.setAttribute("viewBox","0 0 1920 1080");

    svg.classList.add("brush");

    const path = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "path"
    );

    const y = Math.random()*1080;

    const c1 = Math.random()*500+100;

    const c2 = Math.random()*500+500;

    const end = 2200;

    path.setAttribute(
        "d",
        `M-300 ${y}
         C${c1} ${y-120},
         ${c2} ${y+140},
         ${end} ${y}`
    );

    path.setAttribute("fill","none");

    path.setAttribute(
        "stroke",
        Math.random()>.5
        ? "rgba(120,180,255,.12)"
        : "rgba(255,220,120,.10)"
    );

    path.setAttribute("stroke-width",
        Math.random()*28+20
    );

    path.setAttribute("stroke-linecap","round");

    svg.appendChild(path);

    svg.style.position="absolute";

    svg.style.inset="0";

    svg.style.opacity=Math.random()*.6+.2;

    svg.style.animation=`
        drift
        ${25+Math.random()*30}s
        ease-in-out
        infinite
        alternate`;

    windLayer.appendChild(svg);

}

// =========================================================
// Create Stars
// =========================================================

const layer = document.getElementById("constellation-layer");

const card = document.getElementById("memoryCard");

const title = document.getElementById("memoryTitle");

const message = document.getElementById("memoryMessage");

const closeButton = document.getElementById("closeMemory");

memories.forEach(memory => {

    const star = document.createElement("div");

    star.className = "memory-star";

    star.style.left = memory.x + "%";

    star.style.top = memory.y + "%";

    // Optional browser tooltip
    star.title = memory.title;

    star.addEventListener("click", () => {

        title.textContent = memory.title;

        message.textContent = memory.message;

        // Show the memory card
        card.classList.add("show");

        // Blur the background
        document.querySelector(".background").classList.add("blur");
        document.getElementById("constellation-layer").classList.add("blur");
        document.getElementById("intro").classList.add("blur");

    });

    layer.appendChild(star);

});

closeButton.addEventListener("click", () => {

    // Hide the memory card
    card.classList.remove("show");

    // Restore the background
    document.querySelector(".background").classList.remove("blur");
    document.getElementById("constellation-layer").classList.remove("blur");
    document.getElementById("intro").classList.remove("blur");

});

const bgMusic = document.getElementById("bgMusic");

document.addEventListener("click", () => {
bgMusic.volume = 0.60;

bgMusic.play();

}, {once: true});
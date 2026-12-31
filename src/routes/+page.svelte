<script lang="ts">
    import ProfileOrbit from "./ProfileOrbit.svelte";
    import ProjectCarrosel from "./ProjectCarrosel.svelte";
	import type { PageProps } from './$types';
    import { textifyNumber, sufixNumber } from "#lib/literacy-helpers.ts";

    const { data }: PageProps = $props();
    const yearsOld = Math.floor((Date.now() - new Date('08/17/2008').getTime()) / 1000 / 60 / 60 / 24 / 365);
    const yearsExperience = yearsOld - 12; // i started out most promanently at around 13
</script>

<div class="profile-orbit-section">
    <ProfileOrbit links={{
        'The Powder Toy': 'https://powdertoy.co.uk/User.html?Name=thepowderkeg',
        'GitHub': 'https://github.com/RedMan13',
        'Scratch': 'https://scratch.mit.edu/RedMan13',
        'PenguinMod': 'https://penguinmod.com/profile?user=redman13',
        'Roblox': 'https://www.roblox.com/users/749363285/profile',
        'YouTube': 'https://www.youtube.com/channel/UC0NsyMcDBHFWXro1sRHRqMw',
    }}/>
</div>
<div class="blurbious-the-third">
    <p>Hello!!!! Welcome to my crack in the wall!! I hope your visit here is fun. <em>You are the {sufixNumber(data.visitors)} visitor!</em></p>
    <p>This website is a participant of the <a href="https://steve0greatness.github.io/webring">0greatness webring</a> and the
    <a href="https://mossring.dotun.cc/">MossRing</a>, go check them out! Mossing also provides a <a href="https://mossring.dotun.cc/random">
    random page</a> option.</p>
    <p>I am {yearsOld} years old with {textifyNumber(yearsExperience)} years total experience in Computer Programming, most of wich i put into
    Website Development. The specific langauges i work with the best are, in order, TypeScript, Svelte, React, JavaScript, Raw HTML/CSS, C#, Lua,
    Vue. I am also good at interface design, even in highly restricted conditions, such as pure text input/output.</p>
    <p>You can see the projects i have worked on over the years bellow and up in the nav bar.</p>
    <ProjectCarrosel
        links={[
            {
                title: 'PenguinMod',
                link: 'https://penguinmod.com',
                source: 'https://github.com/PenguinMod'
            },
            {
                title: 'Scratch For Discord',
                link: 'https://scratch-for-discord.com',
                icon: 'https://scratch-for-discord.com/scratch.png',
                source: 'https://github.com/scratch-for-discord/Web-Application_Frontend'
            },
            {
                title: 'CC:T Discord',
                link: 'https://github.com/RedMan13/cc-discord',
                icon: '/github.svg'
            },
            {
                title: 'Clamp Coding',
                // link: 'https://clamp-coding.vercel.app',
                link: 'https://github.com/ClampProject/ClampCoding',
                icon: 'https://github.com/ClampProject/ClampCoding/blob/main/static/favicon.png?raw=true'
            }
        ]}
    /><br>
    <iframe
        src="https://discord.com/widget?id=1248818317364301967&theme=dark"
        title="Hello!! You should join this for updates."
        width="234"
        height="343.75"
        allowtransparency
        frameborder="0"
        sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
    ></iframe>
</div>

<style>
    .profile-orbit-section {
        width: 24rem;
        aspect-ratio: 1 / 1;
        float: left
    }
    .blurbious-the-third {
        padding: 1rem;
        font-size: medium;
    }
</style>
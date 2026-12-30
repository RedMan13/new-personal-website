<script lang="ts">
    import { onMount } from "svelte";

    const { links }: { links: { [title: string]: string } } = $props();

    interface OrbitTile {
        title: string,
        link: string,
        icon?: string,
        ent: HTMLElement | null
    }
    let orbitDiv: HTMLElement | null = null;
    const tiles: OrbitTile[] = $derived(Object.entries(links)
        .map(([title, link]) => ({ title, link, ent: null })));

    tiles.splice(tiles.length / 2, 0, {
        title: 'Previous (Steveo) Page',
        link: 'https://steve0greatness.github.io/webring/sites/godslayerakp/prev.xhtml',
        icon: '/webring-prev.png',
        ent: null
    });
    tiles.splice(tiles.length / 2, 0, {
        title: 'Previous (Moss) Page',
        link: 'https://mossring.dotun.cc/godslayerakp/prev',
        icon: '/webring-prev.png',
        ent: null
    });
    tiles.unshift({
        title: 'Next (Steveo) Page',
        link: 'https://steve0greatness.github.io/webring/sites/godslayerakp/next.xhtml',
        icon: '/webring-next.png',
        ent: null
    });
    tiles.unshift({
        title: 'Next (Moss) Page',
        link: 'https://mossring.dotun.cc/godslayerakp/next',
        icon: '/webring-next.png',
        ent: null
    });

    // @todo make it such that this, nothing held now nor prior, gets updated correctly when tiles length changes
    let heldTile = -tiles.length -1;
    let releasedAt = 0;
    onMount(() => {
        let pos = 0;
        let velocity = 0;
        let direction = 0;
        let lastTarget = 0;
        let mx = 0;
        let my = 0;

        document.addEventListener('mousemove', e => {
            if (!orbitDiv) return;
            if (heldTile < 0) return;

            const box = orbitDiv.getBoundingClientRect();
            mx = (e.clientX - box.left) - (box.width / 2);
            my = (e.clientY - box.top) - (box.height / 2);

            velocity = (Math.sqrt(e.movementX * e.movementX + e.movementY * e.movementY) / 140) * direction;
        });

        const targetVel = 0.003;
        const returnRate = 250;
        function draw() {
            velocity = ((velocity - targetVel) * 0.9) + targetVel;
            pos += velocity;
            pos = ((pos + Math.PI) % (Math.PI * 2)) - Math.PI;
            if (heldTile >= 0) {
                const twrong = (Math.atan2(my, mx)
                    - (heldTile / tiles.length * Math.PI * 2));
                const target = twrong - Math.PI * 2 * Math.floor((twrong + Math.PI) / (Math.PI * 2));
                direction = Math.sign(target - lastTarget);
                lastTarget = target;
                pos = ((target - pos) * 0.3) + pos;
            }
            for (let i = 0; i < tiles.length; i++) {
                const { ent } = tiles[i];
                if (!ent) continue;
                const deg = pos + (i / tiles.length * Math.PI * 2);
                let x = Math.cos(deg) * 150;
                let y = Math.sin(deg) * 130;

                if (i === heldTile) {
                    x = ((mx - x) * 0.3) + x;
                    y = ((my - y) * 0.3) + y;

                    const dist = ((mx - x) * (mx - x)) + ((my - y) * (my - y));
                    if (dist > 2000) {
                        heldTile = -(heldTile +1);
                        releasedAt = Date.now();
                    }
                }
                if (i === -(heldTile +1)) {
                    const perc = 1- ((Date.now() - releasedAt) / returnRate);
                    x = ((mx - x) * 0.3 * perc * perc) + x;
                    y = ((my - y) * 0.3 * perc * perc) + y;
                    if (perc <= 0) heldTile = -tiles.length -1;
                }
                ent.style.transform = `translate(${x}px, ${y}px)`;
            }

            requestAnimationFrame(draw);
        }; draw();
    })
</script>

<div class="profile-orbits" bind:this={orbitDiv}>
    <img
        class="profile-picture"
        src="/my-pfp.png"
        alt="My Profile"
        title="Boop!"
    >
    {#each tiles as tile, idx}
        <a
            href={tile.link}
            title={tile.title}
            bind:this={tile.ent}
            class="orbit-link"
            onmouseenter={() => heldTile = idx}
        >
            <img
                alt={tile.title}
                src={tile.icon ??
                    `https://www.google.com/s2/favicons?sz=128&domain=${tile.link}`
                }
            >
        </a>
    {/each}
</div>

<style>
    .profile-picture {
        width: 7rem;
        overflow: hidden;
        border-radius: 1rem;
        position: absolute;
    }
    .profile-orbits {
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .orbit-link {
        position: absolute;
        
    }
    .orbit-link img { width: 2.5rem; }
</style>
<script lang="ts">
    import ProfileOrbit from "./ProfileOrbit.svelte";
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
<span>Hello!!!!</span>

<style>
    .profile-orbit-section {
        width: 24rem;
        aspect-ratio: 1 / 1;
        float: left
    }
</style>
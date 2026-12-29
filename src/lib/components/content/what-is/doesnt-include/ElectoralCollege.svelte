<script lang="ts">
    import { resolve } from '$app/paths';
    import Cite from '$lib/components/ui-custom/Cite.svelte';
</script>

<section id="electoral-college" class="scroll-mt-24">
    <h4>What it gets right</h4>
    <p>
        A candidate can win the presidency with fewer votes than an opponent, and many people find that unfair.
        Voters in large states have a complaint of their own: each state has as many electoral votes as it has members of Congress, two senators included, so a large state gets fewer of them per person than a small one.<Cite source="national-archives-electoral-college" />
    </p>
    <h4>Why TITFUL leaves it out</h4>
    <p>
        Counting the votes differently does nothing about corruption.
        People with money would keep their lobbyists and their access, whichever way the winner was chosen.
    </p>
    <p>
        The Electoral College also has a purpose.
        The founders intended the United States to be a federal republic, and James Madison wrote that electoral votes treat the states "partly as distinct and coequal societies, partly as unequal members of the same society".<Cite source="madison-1788-federalist-39" />
        Alexander Hamilton defended the system as a barrier against mob rule, one that would leave "as little opportunity as possible to tumult and disorder".<Cite source="hamilton-1788-federalist-68" />
        The case against a direct election is that the states with the most people could override the smaller ones.
    </p>
    <p>
        The National Popular Vote Interstate Compact would in effect create a direct election, while keeping the Electoral College in place.
        Its members agree to give their electoral votes to the winner of the national vote, not the winner in their own state.<Cite source="lopez-2026-popular-vote-compact" />
        The argument against it is that this is undemocratic for the people who live in the member states.
        Not every state has to join, and those that stay out would still follow their own voters.
        A member state's voters would be overruled whenever they chose someone other than the national winner.
        As of November 2026, 18 states and the District of Columbia had joined, with 222 of the 270 electoral votes it needs to take effect.<Cite source="lopez-2026-popular-vote-compact" />
    </p>
    <h4>The problem underneath</h4>
    <p>
        If large states feel they have too little say in the federal government, the better explanation is that the federal government has expanded its responsibilities well beyond the original intention.
        The Tenth Amendment reserves the powers it wasn't given to the states, or to the people.
        Many of those responsibilities could shift to each state, where its own voters would decide them.
        The more that stays in Washington, the more every state has riding on a single election.
    </p>
    <h4>What TITFUL offers instead</h4>
    <p>
        The <a href={resolve('/background')}>Background</a> makes the case for holding the federal government to the powers the Constitution grants it.
        On money in politics, <a href={resolve('/pillars/transparency-rules')}>Transparency rules</a> would name the largest donors, whoever wins and however the votes are counted.
    </p>
</section>

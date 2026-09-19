<script lang="ts">
    import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
    import * as Collapsible from "$lib/components/ui/collapsible/index.js";
    import { buttonVariants } from "$lib/components/ui/button/index.js";

    import Background from "$lib/components/content/what-is/Background.svelte";
    import AcronymDetails from "$lib/components/content/what-is/AcronymDetails.svelte";
</script>

<h2 id="what-is" >
    What is TITFUL
</h2>
 
<Collapsible.Root class="group/collapsible w-full space-y-2">
    <div class="flex items-center justify-between">
        <h3>Background</h3>

        <Collapsible.Trigger
            class={buttonVariants({
                variant: "ghost",
                size: "sm",
                class: "h-9 w-9 p-0"
            })}
            aria-label="Toggle Background"
        >
            <ChevronDownIcon
                class="size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-180"
            />
        </Collapsible.Trigger>
    </div>

    <Collapsible.Content class="space-y-2">
        <Background />
    </Collapsible.Content>
</Collapsible.Root>

<h3>TITFUL in detail</h3>
<AcronymDetails />

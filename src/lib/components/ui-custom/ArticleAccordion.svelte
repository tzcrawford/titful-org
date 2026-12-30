<!-- An accordion of articles: each row has a "Read article" button beside its trigger, and opens to a summary. -->
<script lang="ts" generics="Item extends { title: string; href: string }">
    import type { Snippet } from 'svelte';
    import ArticleButton from '$lib/components/ui-custom/ArticleButton.svelte';
    import * as Accordion from '$lib/components/ui/accordion/index.js';

    let { items, name, content }: { items: Item[]; name: string; content: Snippet<[Item]> } = $props();
</script>

<div>
    <Accordion.Root type="single" class="w-full">
        {#each items as item, i (item.title)}
            <Accordion.Item value="{name}-{i + 1}">
                <!-- The button sits beside the trigger, not in it: a link can't be nested in a button. -->
                <div class="flex items-center bg-secondary">
                    <div class="min-w-0 flex-1">
                        <!-- The accordion clips whatever is outside its rounded box, so the focus ring is drawn
                             inside the row and follows the box's corners. -->
                        <Accordion.Trigger
                            class={[
                                'text-base focus:ring-inset',
                                i === 0 && 'rounded-tl-2xl',
                                i === items.length - 1 && 'aria-[expanded=false]:rounded-bl-2xl'
                            ]}
                        >
                            {item.title}
                        </Accordion.Trigger>
                    </div>
                    <div class="px-3">
                        <ArticleButton href={item.href} aria-label="Read article: {item.title}">
                            <span>Read<span class="hidden sm:inline">&nbsp;article</span></span>
                        </ArticleButton>
                    </div>
                </div>
                <Accordion.Content><div class="article-copy pb-2">{@render content(item)}</div></Accordion.Content>
            </Accordion.Item>
        {/each}
    </Accordion.Root>
</div>

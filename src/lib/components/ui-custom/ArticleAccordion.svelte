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
                <div class="flex items-center bg-gray-200">
                    <div class="min-w-0 flex-1">
                        <Accordion.Trigger class="text-base">{item.title}</Accordion.Trigger>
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

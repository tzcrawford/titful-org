<script lang="ts">
    import { resolve } from '$app/paths';
    import { blog } from '$lib/posts';
</script>

<p>
    TITFUL.org is live. It has an article on each of the six policies:
    <a href={resolve('/pillars/transparency-rules')}>transparency rules</a>,
    <a href={resolve('/pillars/ip-abolition')}>intellectual property abolition</a>,
    <a href={resolve('/pillars/trust-busting')}>trust busting</a>,
    <a href={resolve('/pillars/full-reserve-banking')}>full reserve banking</a>,
    <a href={resolve('/pillars/universal-basic-income')}>universal basic income</a>, and
    <a href={resolve('/pillars/laissez-faire-bargaining')}>laissez-faire bargaining</a>.
</p>
<p>
    The <a href={resolve('/background')}>Background</a> explains the problem they respond to. New posts will appear here
    and in the <a href={blog.feedPath}>RSS feed</a>.
</p>

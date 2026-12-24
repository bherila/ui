@props(['label', 'sections', 'countLabel' => 'waiting', 'before' => null])
<aside {{ $attributes->class('ui-sidebar') }}>
  <div class="ui-sidebar-scroll"><x-ui::nav :label="$label" :sections="$sections" :count-label="$countLabel" :before="$before" /></div>
</aside>

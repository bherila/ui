@props(['label', 'sections', 'countLabel' => null, 'before' => null])
<div {{ $attributes->class('ui-sidebar') }}>
  <div class="ui-sidebar-scroll"><x-ui::nav :label="$label" :sections="$sections" :count-label="$countLabel" :before="$before" /></div>
</div>

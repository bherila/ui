@props(['label', 'sections', 'countLabel' => null, 'menuLabel' => null, 'before' => null])
<div {{ $attributes->class('ui-shell') }}>
  <x-ui::nav-menu :label="$label" :sections="$sections" :count-label="$countLabel" :menu-label="$menuLabel" :before="$before" />
  <x-ui::sidebar :label="$label" :sections="$sections" :count-label="$countLabel" :before="$before" />
  <div id="ui-content" tabindex="-1" class="ui-shell-content">{{ $slot }}</div>
</div>

@props(['label', 'sections', 'countLabel' => 'waiting', 'menuLabel' => 'Menu', 'before' => null])
<div {{ $attributes->class('ui-shell') }}>
  <x-ui::nav-menu :label="$label" :sections="$sections" :count-label="$countLabel" :menu-label="$menuLabel" :before="$before" />
  <x-ui::sidebar :label="$label" :sections="$sections" :count-label="$countLabel" :before="$before" />
  <div class="ui-shell-content">{{ $slot }}</div>
</div>

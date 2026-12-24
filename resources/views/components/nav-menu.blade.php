@props(['label', 'sections', 'countLabel' => null, 'menuLabel' => null, 'before' => null])
{{-- A <details>, so it works without a script. installNavigation() from bwh-ui/nav-menu also closes it on Escape or a tap outside. --}}
<details data-ui-nav-menu="" {{ $attributes->class('ui-nav-menu') }}>
  <summary>
    <span class="ui-nav-menu-current">{{ \BWH\Ui\Navigation::current($sections) ?? $label }}</span>
    <span class="ui-nav-menu-button">{{ $menuLabel ?? \BWH\Ui\Localization::text('menu') }}<x-ui::icon name="chevron-down" /></span>
  </summary>
  <div class="ui-nav-menu-panel"><x-ui::nav :label="$label" :sections="$sections" :count-label="$countLabel" :before="$before" /></div>
</details>

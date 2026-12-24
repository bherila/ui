@props(['name', 'tone' => 'accent'])
<span {{ $attributes->class('ui-tile') }} data-tone="{{ $tone }}"><x-ui::icon :name="$name" /></span>

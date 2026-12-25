<?php

namespace BWH\Ui\Tests\Feature;

use BWH\Ui\Tests\TestCase;
use Dom\Element;
use Dom\HTMLDocument;
use Dom\Node;
use Dom\Text;
use PHPUnit\Framework\Attributes\DataProvider;

/** tests/parity.test.tsx writes the snapshots from the React components. */
class ParityTest extends TestCase
{
    /** @return array<string, array{string, string}> */
    public static function components(): array
    {
        return [
            'shell' => ['shell', <<<'BLADE'
                <x-ui::shell :label="$nav['label']" :sections="$nav['sections']" :count-label="$nav['countLabel']" :menu-label="$nav['menuLabel']"><p>Page</p></x-ui::shell>
                BLADE],
            'page header' => ['page-header', <<<'BLADE'
                <x-ui::page-header :title="$header['title']" :description="$header['description']"><x-slot:actions><a href="/admin">Refresh</a></x-slot:actions></x-ui::page-header>
                BLADE],
            'rows' => ['rows', '<x-ui::rows label="Waiting"><x-ui::row-link href="/" label="Home" /></x-ui::rows>'],
            'choosing' => ['choosing', <<<'BLADE'
                <x-ui::panel compact>
                  <x-ui::search-field label="Search people" placeholder="Name or email" name="q" value="Alex" />
                  <x-ui::search-field label="Search groups" />
                  <x-ui::pick-list label="People">
                    <x-ui::pick-row href="/people/1" selected id="person-1">Alex <x-ui::pill tone="ok">Active</x-ui::pill></x-ui::pick-row>
                    <x-ui::pick-row href="/people/2">Blair <x-ui::pill>Admin</x-ui::pill></x-ui::pick-row>
                    <x-ui::pick-row selected>Casey</x-ui::pick-row>
                    <x-ui::pick-row disabled="">Drew</x-ui::pick-row>
                  </x-ui::pick-list>
                </x-ui::panel>
                BLADE],
            'panel' => ['panel', '<x-ui::panel class="details">Details</x-ui::panel>'],
            'every locale' => ['locales', <<<'BLADE'
                @foreach (\BWH\Ui\Localization::LANGUAGES as $locale => $name)
                  @php(app()->setLocale($locale))
                  <section lang="{{ str_replace('_', '-', $locale) }}">
                    <x-ui::skip-link />
                    <x-ui::nav-menu label="Admin" :sections="[]" />
                    <x-ui::count :value="1234" />
                    <x-ui::count :value="1234567" />
                    @foreach (\BWH\Ui\Accent::cases() as $accent)<i>{{ $accent->label() }}</i>@endforeach
                    <b>{{ $name }}</b>
                  </section>
                @endforeach
                BLADE],
            'row link' => ['row-link', <<<'BLADE'
                <x-ui::row-link :href="$row['href']" :label="$row['label']" :description="$row['description']" :icon="$row['icon']" :tone="$row['tone']" :count="$row['count']" />
                BLADE],
        ];
    }

    #[DataProvider('components')]
    public function test_blade_components_render_the_shared_markup(string $snapshot, string $template): void
    {
        $fixtures = __DIR__.'/../fixtures/';
        $data = json_decode((string) file_get_contents($fixtures.'components.json'), true, flags: JSON_THROW_ON_ERROR);
        $page = HTMLDocument::createFromString('<!DOCTYPE html><body>'.$this->blade($template, $data));

        $this->assertStringEqualsFile($fixtures.$snapshot.'.txt', self::normalized($page->body));
    }

    private static function normalized(Node $node, int $depth = 0): string
    {
        $out = '';
        foreach ($node->childNodes as $child) {
            $indent = str_repeat('  ', $depth);
            if ($child instanceof Element) {
                $attributes = [];
                foreach ($child->attributes as $attribute) {
                    $attributes[] = ' '.$attribute->name.'='.json_encode($attribute->value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
                }
                sort($attributes, SORT_STRING);
                $out .= $indent.$child->localName.implode('', $attributes)."\n".self::normalized($child, $depth + 1);
            } elseif ($child instanceof Text && trim($child->data) !== '') {
                $out .= $indent.'"'.trim($child->data)."\"\n";
            }
        }

        return $out;
    }
}

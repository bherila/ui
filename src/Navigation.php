<?php

namespace BWH\Ui;

/**
 * The links that the navigation components take: plain arrays, in the shape of the
 * React components' props.
 *
 * @phpstan-type NavItem array{label: string, href: string, id?: string, icon?: string, active?: bool, count?: int|null}
 * @phpstan-type NavSection array{label?: string|null, items: list<NavItem>}
 */
final class Navigation
{
    /**
     * The label of the page being shown.
     *
     * @param  list<NavSection>  $sections
     */
    public static function current(array $sections): ?string
    {
        foreach ($sections as $section) {
            foreach ($section['items'] as $item) {
                if ($item['active'] ?? false) {
                    return $item['label'];
                }
            }
        }

        return null;
    }
}

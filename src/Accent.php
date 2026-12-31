<?php

namespace BWH\Ui;

/** The accents a site can choose from, in the order to offer them. The colors are in css/accents.css. */
enum Accent: string
{
    case Ocean = 'ocean';
    case Cobalt = 'cobalt';
    case Forest = 'forest';
    case Jade = 'jade';
    case Olive = 'olive';
    case Amber = 'amber';
    case Rust = 'rust';
    case Plum = 'plum';
    case Orchid = 'orchid';
    case Rose = 'rose';
    case Mono = 'mono';

    public const DEFAULT = self::Ocean;

    /** Its name for a picker, in the application's locale. */
    public function label(): string
    {
        return Localization::text("accents.{$this->value}");
    }

    /** The stored or configured accent, or the default for anything that is not one. */
    public static function fromOrDefault(mixed $value): self
    {
        return (is_string($value) ? self::tryFrom($value) : null) ?? self::DEFAULT;
    }
}

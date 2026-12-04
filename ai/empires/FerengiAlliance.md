# Ferengi Alliance

- **Type:** Empire (pre-scripted)
- **ID:** `FerengiAlliance`
- **Listed in:** [Empires > Major Powers](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/empires.html?tab=empires&select=FerengiAlliance](https://www.stnewhorizons.org/empires.html?tab=empires&select=FerengiAlliance)

## Overview

- **Quadrant:** Major Powers
- **Adjective:** Ferengi
- **Spawn enabled:** always (this empire is always placed in the galaxy when its map allows it) (raw value `always`)
- **Flag name:** `empire_FerengiAlliance`
- **Flag icon:** `trek__ferengi`
- **File:** `STH_00_major_powers.txt`

## Description

Alpha Quadrant

Average Difficulty

The Ferengi are a humanoid species from the planet Ferenginar. They are known for their civilisation which is built on a foundation of free enterprise, where earning profit is the sole meaningful goal in life.

Ferengi are shorter than most humanoids with orange-brown skin, enlarged skulls, wrinkled noses and sharp teeth.

Their most distinguishing feature is their large ears - or lobes - which give them extremely acute hearing.

## Info

- **Authority:** [Corporate](../authorities/auth_corporate.md) (`auth_corporate`)
- **Government:** [Corporate Oligarchy](../governments/gov_ferengi_board.md) (`gov_ferengi_board`)
- **Origin:** Rules of Acquisition (`origin_ferengi`)
- **Ship Prefix:** FMS
- **Culture:** `ferengi_01`
- **Homeworld:** Ferenginar
- **Planet Class:** Class M-O (Temperate) (`pc_continental`)
- **System:** Ventarus Idrilon

## Ethics

- Egalitarian (`ethic_egalitarian`)
- Fanatic Materialist (`ethic_fanatic_materialist`)

## Civics

- [Ritualised Greed](../civics/civic_ritualized_greed.md) (`civic_ritualized_greed`)
- [Rules of Acquisition](../civics/civic_megacorp_rules_acquisition.md) (`civic_megacorp_rules_acquisition`)

## Species

- Name: Ferengi
- Plural: Ferengi
- Class: Humanoid
- Adjective: Ferengi
- Portrait: Ferengi
- **Traits:**
  - trait_industrious
  - trait_thrifty
  - trait_wasteful
  - trait_coward
  - trait_organic

Resolved:

- **Species name:** Ferengi
- **Plural:** Ferengi
- **Species class:** Humanoid (`FER`) - archetype `HUMANOID`, graphical culture `ferengi_01`, defined in `sth_species_classes.txt`
- **Portrait:** `ferengi`

### Species traits (5)

- [Industrious](../traits/trait_industrious.md) (`trait_industrious`)
- [Thrifty](../traits/trait_thrifty.md) (`trait_thrifty`)
- [Greedy](../traits/trait_wasteful.md) (`trait_wasteful`)
- [Cowards](../traits/trait_coward.md) (`trait_coward`)
- [Organic](../traits/trait_organic.md) (`trait_organic`)

## Ruler

- Gender: Male
- Name: Sekwel
- Portrait: Ferengi Male 01
- +0 Texture
- +0 Attachment
- +0 Clothes
- Ruler Title: Grand Nagus
- Ruler Title Female: Grand Nagus
- Leader Class: Official
- Trait: Mining Rush

Resolved:

- **Ruler name:** Sekwel
- **Ruler trait:** [Mining Rush](../traits/trait_ruler_industrialist.md) (`trait_ruler_industrialist`)
- **Ruler title:** Grand Nagus (`PRESCRIPTED_ruler_title_FerengiAlliance`)
- **Ruler title female:** Grand Nagus (`PRESCRIPTED_ruler_title_FerengiAlliance`)

## Galaxy maps

Galaxy maps whose data list this empire (the interactive map may hide entries outside the quadrants it shows):

- Default Galaxy (All Races) (`default`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Medium Galaxy (~30 Races) (`medium`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Alpha/Beta Quadrant (Large) (`alpha_beta`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Alpha/Beta Quadrant (Small) (`alpha_beta_small`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Gamma Quadrant (`gamma`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Mirror Universe (Full) (`mirror`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Mirror Universe (Alpha/Beta) (`alpha_beta_mirror`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Birth of the Federation (`botf`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Lore Galaxy Map (`lore`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Mirror Lore Galaxy (`mirror_lore`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- TNG Galaxy Map (`tng`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- TNG Lore Galaxy Map (`tng_lore`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- TNG Mirror Universe (`tng_mirror`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- TNG Mirror Lore (`tng_mirror_lore`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`
- Default Galaxy (Variant B) (`default_b`): start system Ventarus Indrilon, map group Major Powers, system initializer `ferengi_homeworld`

---

[Empires index](index.md) | [All areas](../index.md)

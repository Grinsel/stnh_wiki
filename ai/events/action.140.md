# Subjugating \[GetPreFTLUpperPlural\]

- **Type:** Event
- **ID:** `action.140`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.140](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.140)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Subjugating \[GetPreFTLUpperPlural\] (text key `action.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:conquered_primitive_country`
- **Picture:** `GFX_evt_ground_combat` ([image](https://www.stnewhorizons.org/pictures/ground_combat.webp))
- **Source file:** `on_action_events.txt`

## Description (9 variants)

The event text has 9 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 9

Text key `action.14.desc` (this key has no text in the game's localisation files).

**Condition** (this text is used if):

- **None of these:**
  - Has **Gestalt Consciousness** ethic
  - **Target "conquered primitive species":**
    - **Has Citizenship Type:**
      - Empire: Root
      - Type: Undesirables

## Description variant 2 of 9

Our armies have successfully invaded and subdued the \[GetPreFTLLower\] forces on \[conquered_primitive_world.GetName\]. The locals have wisely elected to succumb to our rule, and we have now begun to purge them from the planet as per policy, in order to prime the terrain for \[Root.GetAdj\] industry.

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic
- **Target "conquered primitive species":**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Undesirables

## Description variant 3 of 9

Our peacekeeping enforcers have successfully pacified the \[GetPreFTLLowerPlural\] on \[conquered_primitive_world.GetName\]. The \[conquered_primitive_species.GetNamePlural\] were coerced into ceasing their quaint attempts at resistance when they realized we only desire to serve them. They are currently being transported into specially designed habitats, where we will ensure they want for nothing. Unfortunately, it may take some time before their underdeveloped minds acclimatize to being freed from the burden of self-determination.

**Condition** (this text is used if):

- Has civic **Rogue Servitor**

## Description variant 4 of 9

The primitive organics on \[conquered_primitive_world.GetName\] have been subjugated by our landing forces. Though their feeble combat capabilities are indicators of an undeveloped society, our bio-analyst bots have concluded that their neural capacities show promise. They will be assimilated.

**Condition** (this text is used if):

- Has civic **Driven Assimilator**

## Description variant 5 of 9

Our Hunter-Killer units have effortlessly trampled the pitiful defenses mounted by the primitive organics on \[conquered_primitive_world.GetName\]. Any remaining specimens are being systematically annihilated, so that they will never evolve to threaten the galaxy with their organic agenda.

**Condition** (this text is used if):

- Has civic **Determined Exterminator**

## Description variant 6 of 9

The primitive organics on \[conquered_primitive_world.GetName\] have been subdued after mounting a grossly insufficient attempt at resisting our landing incursion. Any remaining \[conquered_primitive_species.GetNamePlural\] will be removed in accordance with established bio-species management protocols.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**
- **Target "conquered primitive species":**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Undesirables
- **None of these:**
  - Has civic **Rogue Servitor**
  - Has civic **Driven Assimilator**
  - Has civic **Determined Exterminator**

## Description variant 7 of 9

The primitive organics on \[conquered_primitive_world.GetName\] have been subdued after mounting a grossly insufficient attempt at resisting our landing incursion. Any surviving specimens will be amalgamated into the \[Root.GetSpeciesAdj\] energy grid.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**
- **Target "conquered primitive species":**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Slaves
- **None of these:**
  - Has civic **Rogue Servitor**
  - Has civic **Driven Assimilator**
  - Has civic **Determined Exterminator**

## Description variant 8 of 9

The fragmented minds of the primitive \[conquered_primitive_species.GetNamePlural\] were no match for our unified landing forces on \[conquered_primitive_world.GetName\], and the surface has now been secured. The remaining \[GetPreFTLLowerPlural\] are of no use to us, and will be expunged from the planet, as the \[GetGestaltEntityName\] wills.

**Condition** (this text is used if):

- Has authority type **Hive Mind**
- **Target "conquered primitive species":**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Undesirables

## Description variant 9 of 9

The fragmented minds of the primitive \[conquered_primitive_species.GetNamePlural\] were no match for our unified landing forces on \[conquered_primitive_world.GetName\], and the planet has now been secured. The remaining \[GetPreFTLLowerPlural\] will be used as livestock to feed our \[Root.GetSpeciesSpawnNamePlural\].

**Condition** (this text is used if):

- Has authority type **Hive Mind**
- **Target "conquered primitive species":**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Slaves

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "conquered primitive country":**
  - **If the following is true:**
    - Pops on planet: at most 500
  - **Then do:**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Stop processing
  - **If the following is true:**
    - Pops on planet: at least 500
    - Pops on planet: at most 1000
  - **Then do:**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Stop processing
  - **If the following is true:**
    - Pops on planet: at least 1000
    - Pops on planet: at most 1500
  - **Then do:**
    - Add district: **City**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Add district: **Industrial District**
    - Stop processing
  - **If the following is true:**
    - Pops on planet: at least 1500
    - Pops on planet: at most 2000
  - **Then do:**
    - Add district: **City**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Add district: **Agricultural District**
    - Add district: **Industrial District**
    - Add district: **Industrial District**
    - Stop processing
  - **If the following is true:**
    - Pops on planet: at least 2000
    - Pops on planet: at most 2500
  - **Then do:**
    - Add district: **City**
    - Add district: **City**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Add district: **Agricultural District**
    - Add district: **Industrial District**
    - Add district: **Industrial District**
    - Stop processing
  - **If the following is true:**
    - Pops on planet: at least 2500
    - Pops on planet: at most 3000
  - **Then do:**
    - Add district: **City**
    - Add district: **City**
    - Add district: **City**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Add district: **Agricultural District**
    - Add district: **Industrial District**
    - Add district: **Industrial District**
    - Add district: **Commercial District**
    - Stop processing
  - **If the following is true:**
    - Pops on planet: at least 3000
    - Pops on planet: at most 3500
  - **Then do:**
    - Add district: **City**
    - Add district: **City**
    - Add district: **City**
    - Add district: **City**
    - Add district: **City**
    - Add district: **Agricultural District**
    - Add district: **Agricultural District**
    - Add district: **Industrial District**
    - Add district: **Industrial District**
    - Add district: **Commercial District**
    - Stop processing

## Options (9)

1. The xenos are no match for us!
2. To them our weapons must appear like magic...
3. Our divine right shines true.
4. Their evolution will benefit from our control.
5. Our Empire grows.
6. They shall make lovely bio-trophies!
7. Commence identity sublimation.
8. Commencing weapons testing...
9. Received.

## Option 1 of 9: The xenos are no match for us!

Button text key: `action.14.a.phobe`

**Tooltip:** *Stellar Culture Shock modifier added to \[From.From.From.GetName\], drastically reducing output and reducing stability for several years to come.* (key `action.14.a.tooltip`)

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

## Option 2 of 9: To them our weapons must appear like magic...

Button text key: `action.14.a.military`

**Tooltip:** *Stellar Culture Shock modifier added to \[From.From.From.GetName\], drastically reducing output and reducing stability for several years to come.* (key `action.14.a.tooltip`)

### Shows if

The option is only shown if:

- Has **Fanatic Militarist** ethic OR Has **Militarist** ethic
- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

## Option 3 of 9: Our divine right shines true.

Button text key: `action.14.a.spirit`

**Tooltip:** *Stellar Culture Shock modifier added to \[From.From.From.GetName\], drastically reducing output and reducing stability for several years to come.* (key `action.14.a.tooltip`)

### Shows if

The option is only shown if:

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic
- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic

## Option 4 of 9: Their evolution will benefit from our control.

Button text key: `action.14.a.material`

**Tooltip:** *Stellar Culture Shock modifier added to \[From.From.From.GetName\], drastically reducing output and reducing stability for several years to come.* (key `action.14.a.tooltip`)

### Shows if

The option is only shown if:

- Has **Fanatic Materialist** ethic OR Has **Materialist** ethic
- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic

## Option 5 of 9: Our Empire grows.

Button text key: `action.14.a`

**Tooltip:** *Stellar Culture Shock modifier added to \[From.From.From.GetName\], drastically reducing output and reducing stability for several years to come.* (key `action.14.a.tooltip`)

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Militarist** ethic
  - Has **Fanatic Spiritualist** ethic
  - Has **Spiritualist** ethic
  - Has **Fanatic Materialist** ethic
  - Has **Materialist** ethic
  - Has authority type **Machine Intelligence**

## Option 6 of 9: They shall make lovely bio-trophies!

Button text key: `action.14.a.serv`

**Tooltip:** *Stellar Culture Shock modifier added to \[From.From.From.GetName\], drastically reducing output and reducing stability for several years to come.* (key `action.14.a.tooltip`)

### Shows if

The option is only shown if:

- Has civic **Rogue Servitor**

## Option 7 of 9: Commence identity sublimation.

Button text key: `action.14.a.assim`

**Tooltip:** *Stellar Culture Shock modifier added to \[From.From.From.GetName\], drastically reducing output and reducing stability for several years to come.* (key `action.14.a.tooltip`)

### Shows if

The option is only shown if:

- Has civic **Driven Assimilator**

## Option 8 of 9: Commencing weapons testing...

Button text key: `action.14.a.term`

**Tooltip:** *Stellar Culture Shock modifier added to \[From.From.From.GetName\], drastically reducing output and reducing stability for several years to come.* (key `action.14.a.tooltip`)

### Shows if

The option is only shown if:

- Has civic **Determined Exterminator**

## Option 9 of 9: Received.

Button text key: `action.14.a.mach`

**Tooltip:** *Stellar Culture Shock modifier added to \[From.From.From.GetName\], drastically reducing output and reducing stability for several years to come.* (key `action.14.a.tooltip`)

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**
- **None of these:**
  - Has civic **Rogue Servitor**
  - Has civic **Driven Assimilator**
  - Has civic **Determined Exterminator**

## Triggered By (1)

Events that fire this event:

- [Subjugating \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/action.14.md) (`action.14`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Subjugating \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/action.14.md) (`action.14`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Subjugating \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/action.14.md) (`action.14`)
- depth 1: [Subjugating \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/action.140.md) (`action.140`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

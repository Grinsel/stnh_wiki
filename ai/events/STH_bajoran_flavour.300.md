# The Bajoran Question

- **Type:** Event
- **ID:** `STH_bajoran_flavour.300`
- **Listed in:** [Events > STH_bajoran_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.300](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.300)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_flavour` (faction: bajoran, category: misc, 7 events)
- **Title:** The Bajoran Question (text key `STH_bajoran_flavour.300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_flavour_events.txt`

## Description

Our recent integration of the planet Bajor and it's population has lead to an interesting position, Bajor has a wealth of resources and a population that we could easily enslave and put to work for the good of \[Root.GetName\], many on \[Root.capital_scope.GetName\] feel this could be an easy opportunity to plunder a world of its riches, whilst the religious fools on the planet sit helpless at our feet.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Country flag *"bajoran_republic"* is set
- **Any one of:**
  - Country flag *"cardassian_union"* is set
  - Country flag *"tholian_assembly"* is set
  - Country flag *"klingon_empire"* is set
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"tamarian_unity"* is set
  - Country flag *"pakled_big_clans"* is set
  - Country flag *"caitian_union"* is set
  - Country flag *"the_dominion"* is set

## Options (2)

1. Bajor should remain free.
2. Bajor should remain free.

## Option 1 of 2: Bajor should remain free.

Button text key: `STH_bajoran_flavour.300.a`

### Effects

- Medium Fixed Influence Reward: **yes**

## Option 2 of 2: Bajor should remain free.

Button text key: `STH_bajoran_flavour.300.a`

### Effects

- Gain Food +50, Minerals +250, Alloys +500
- Set country flag *"bajoran_slaves"*
- **Gain monthly resources (scaled):**
  - Resource: Food
  - `value = 1`
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Apply modifier **"Occupation"** for 10957 days
  - **Every Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - **Set Citizenship Type:**
      - Type: Slaves
      - Cooldown: **no**
    - **Set Living Standard:**
      - Type: Basic Subsistence
      - Cooldown: **no**
    - **Set Slavery Type:**
      - Type: Chattel Slavery
      - Cooldown: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if Country flag *"cardassian_union"* is set

### Flags set

`bajoran_slaves`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_subject_integrated`

## Flags set by this event

`bajoran_slaves`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# The Stewardship of Bajor

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.90`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.90](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** The Stewardship of Bajor (text key `STH_bajoran_mechanics.90.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

A delegation from the Vedek Assembly has requested an audience. Bajor's new political circumstances do not alter the place of the Prophets in the lives of its people. The Assembly asks whether its traditions will be honoured, placed under state supervision, or allowed to continue in private.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"bajoran_republic"* is set
- **Not:** Country flag *"sth_bajoran_faith_policy_chosen"* is set
- **Any one of:**
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Bajor
  - **For any subject where:**
    - Country flag *"bajoran_republic"* is set

## Options (3)

1. Honour the Covenant of the Prophets.
2. Place the Faith under state supervision.
3. Bajor's spiritual affairs will remain private.

## Option 1 of 3: Honour the Covenant of the Prophets.

Button text key: `STH_bajoran_mechanics.90.a`

### Effects

- Set country flag *"sth_bajoran_faith_policy_chosen"*
- Set country flag *"sth_bajoran_faith_respected"*
- **For every owned planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Apply modifier **"Bajoran Spiritual Autonomy Respected"** for -1 days
- **Every Subject:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Apply opinion modifier *"opinion_sth_bajoran_faith_respected"* towards The root scope
  - **For every owned planet:**
    - **Where:**
      - Has Carrier Flag: Planet Bajor
    - Apply modifier **"Bajoran Spiritual Autonomy Respected"** for -1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x8)** if Has **Spiritualist** ethic
- **More likely (x4)** if Has **Xenophile** ethic
- **Less likely (x0.25)** if Has **Xenophobe** ethic
- **Less likely (x0.25)** if Country flag *"cardassian_union"* is set

### Flags set

`sth_bajoran_faith_policy_chosen`, `sth_bajoran_faith_respected`

## Option 2 of 3: Place the Faith under state supervision.

Button text key: `STH_bajoran_mechanics.90.b`

### Effects

- Set country flag *"sth_bajoran_faith_policy_chosen"*
- Set country flag *"sth_bajoran_faith_suppressed"*
- **For every owned planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Apply modifier **"Bajoran Faith Under State Supervision"** for -1 days
- **Every Subject:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Apply opinion modifier *"opinion_sth_bajoran_faith_suppressed"* towards The root scope
  - **For every owned planet:**
    - **Where:**
      - Has Carrier Flag: Planet Bajor
    - Apply modifier **"Bajoran Faith Under State Supervision"** for -1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x8)** if Has **Xenophobe** ethic
- **More likely (x4)** if Has **Authoritarian** ethic
- **More likely (x3)** if Has **Militarist** ethic
- **More likely (x12)** if Country flag *"cardassian_union"* is set
- **Less likely (x0.25)** if Has **Spiritualist** ethic

### Flags set

`sth_bajoran_faith_policy_chosen`, `sth_bajoran_faith_suppressed`

## Option 3 of 3: Bajor's spiritual affairs will remain private.

Button text key: `STH_bajoran_mechanics.90.c`

### Effects

- Set country flag *"sth_bajoran_faith_policy_chosen"*
- Set country flag *"sth_bajoran_faith_private"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

### Flags set

`sth_bajoran_faith_policy_chosen`, `sth_bajoran_faith_private`

## Flags set by this event

`sth_bajoran_faith_policy_chosen`, `sth_bajoran_faith_private`, `sth_bajoran_faith_respected`, `sth_bajoran_faith_suppressed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

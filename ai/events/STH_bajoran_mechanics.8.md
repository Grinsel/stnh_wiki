# Time for the Vedeks to Elect a new Kai

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.8`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.8](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Time for the Vedeks to Elect a new Kai (text key `STH_bajoran_mechanics.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

While the loss of the previous Kai was a blow to the \[Root.GetName\], the Vedek Assembly has come together to elect a new Kai to lead the Faith. The leading Vedeks have come together and will select a new Kai to guide the Bajoran people and help them walk the path of the Prophets.

## Trigger Conditions

The event can only fire if:

- Has Bajoran Spiritual Events: **yes**
- **None of these:**
  - **For any owned leader where:**
    - Leader flag *"bajoranKai"* is set
  - **For any owned leader where:**
    - Is Councilor Type: Kai

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"bajoranVedek"* is set
- **Then do:**
  - **Create a new leader:**
    - Species: Event Target:BajoranSpecies
    - Name:
    - Class: Official
    - +2 Skill
    - **Traits:**
      - Trait: Vedek
    - **Effect:**
      - Remember this globally as target *"bajoranVedek1"*
      - Make Vedek: **yes**
      - Give Bajoran Religion Trait Flag: **yes**
  - **Create a new leader:**
    - Species: Event Target:BajoranSpecies
    - Name:
    - Class: Official
    - +2 Skill
    - **Traits:**
      - Trait: Vedek
    - **Effect:**
      - Remember this globally as target *"bajoranVedek2"*
      - Make Vedek: **yes**
      - Give Bajoran Religion Trait Flag: **yes**
- **Otherwise:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranVedek"* is set
    - Remember this as target *"bajoranVedek1"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranVedek"* is set
      - **Not:** Is the same as Target "bajoranVedek1"
    - Remember this as target *"bajoranVedek2"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranVedek"* is set
      - **None of these:**
        - Is the same as Target "bajoranVedek1"
        - Is the same as Target "bajoranVedek2"
    - Remember this as target *"bajoranVedek3"*
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranVedek"* is set
      - **None of these:**
        - Is the same as Target "bajoranVedek1"
        - Is the same as Target "bajoranVedek2"
        - Is the same as Target "bajoranVedek3"
    - Remember this as target *"bajoranVedek4"*

## Options (4)

1. \[bajoranVedek1.GetName\]'s Pagh is strong.
2. \[bajoranVedek2.GetName\]'s Pagh is strong.
3. \[bajoranVedek3.GetName\]'s Pagh is strong.
4. \[bajoranVedek4.GetName\]'s Pagh is strong.

## Option 1 of 4: \[bajoranVedek1.GetName\]'s Pagh is strong.

Button text key: `STH_bajoran_mechanics.8.a`

### Shows if

The option is only shown if:

- Target "bajoranVedek1" exists

### Effects

- **Target "bajoranVedek1":**
  - Promote Bajoran Kai: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if
  - **Target "bajoranVedek1":**
    - Leader flag *"kaiwinn"* is set
- **More likely (x100)** if
  - **Target "bajoranVedek1":**
    - Leader flag *"bareilantos"* is set
- **More likely (x100)** if
  - **Target "bajoranVedek1":**
    - Leader flag *"kaiopaka"* is set

## Option 2 of 4: \[bajoranVedek2.GetName\]'s Pagh is strong.

Button text key: `STH_bajoran_mechanics.8.b`

### Shows if

The option is only shown if:

- Target "bajoranVedek2" exists

### Effects

- **Target "bajoranVedek2":**
  - Promote Bajoran Kai: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if
  - **Target "bajoranVedek2":**
    - Leader flag *"kaiwinn"* is set
- **More likely (x100)** if
  - **Target "bajoranVedek2":**
    - Leader flag *"bareilantos"* is set
- **More likely (x100)** if
  - **Target "bajoranVedek2":**
    - Leader flag *"kaiopaka"* is set

## Option 3 of 4: \[bajoranVedek3.GetName\]'s Pagh is strong.

Button text key: `STH_bajoran_mechanics.8.c`

### Shows if

The option is only shown if:

- Target "bajoranVedek3" exists

### Effects

- **Target "bajoranVedek3":**
  - Promote Bajoran Kai: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if
  - **Target "bajoranVedek3":**
    - Leader flag *"kaiwinn"* is set
- **More likely (x100)** if
  - **Target "bajoranVedek3":**
    - Leader flag *"bareilantos"* is set
- **More likely (x100)** if
  - **Target "bajoranVedek3":**
    - Leader flag *"kaiopaka"* is set

## Option 4 of 4: \[bajoranVedek4.GetName\]'s Pagh is strong.

Button text key: `STH_bajoran_mechanics.8.d`

### Shows if

The option is only shown if:

- Target "bajoranVedek4" exists

### Effects

- **Target "bajoranVedek4":**
  - Promote Bajoran Kai: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100)** if
  - **Target "bajoranVedek4":**
    - Leader flag *"kaiwinn"* is set
- **More likely (x100)** if
  - **Target "bajoranVedek4":**
    - Leader flag *"bareilantos"* is set
- **More likely (x100)** if
  - **Target "bajoranVedek4":**
    - Leader flag *"kaiopaka"* is set

## Triggered By (1)

Events that fire this event:

- [Death of Kai \[deadBajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.5.md) (`STH_bajoran_mechanics.5`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_bajoran_mechanics.3`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.3.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_bajoran_mechanics.3`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.3.md)
- depth 1: [Death of Kai \[deadBajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.5.md) (`STH_bajoran_mechanics.5`)
- depth 2: [Time for the Vedeks to Elect a new Kai](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.8.md) (`STH_bajoran_mechanics.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

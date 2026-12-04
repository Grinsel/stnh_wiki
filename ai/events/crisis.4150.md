# They Will Kneel

- **Type:** Event
- **ID:** `crisis.4150`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4150](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** They Will Kneel (text key `crisis.4150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_death_from_above` ([image](https://www.stnewhorizons.org/pictures/death_from_above.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The years go by, and yet the fires within each \[Root.GetSpeciesName\] burns with unshakable determination. Our dominion is expanding and so is the magnitude of our efforts.

As we encounter other empires we only have to give them two options: unconditional allegiance or complete annihilation. That is, if they are given an option at all.

One way or the other, the \[Root.GetName\] keeps growing.

**Condition** (this text is used if):

- **Not:** Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

Approximate date for complete domination of local sector is in line with earlier projections. Threat posed by local organic powers is statistically insignificant. Estimating risk of successful interference by lesser machines...

\<\< minimal \>\>

Proceeding.

**Condition** (this text is used if):

- Has authority type **Machine Intelligence**

## Description variant 3 of 3

Our determination persists, even in the face of outrage and anger. Billions of minds oppose us but their unity is shallow, lessened by their swelling numbers and reduced by the magnitude of individuals. Every new body of our collective is a mind dedicated to the same end, our dream an undeniable tomorrow.

Our wills collide and the other races of the galaxy prove brittle.

**Condition** (this text is used if):

- Has authority type **Hive Mind**

## Options (1)

1. Go forth and conquer.

## Option 1 of 1: Go forth and conquer.

Button text key: `crisis.4150.a`

**Tooltip:** *New Crisis Perks have been unlocked* (key `new_crisis_perks_tt`)

### Effects

- **The root scope:**
  - **If the following is true:**
    - **Not:** Has **Gestalt Consciousness** ethic
  - **Then do:**
    - **Enable special project:**
      - Name: Merge Request
      - Owner: ROOT
  - **Otherwise, if:**
    - Has authority type **Machine Intelligence**
  - **Then do:**
    - **Enable special project:**
      - Name: Merge Request
      - Owner: ROOT
  - **Otherwise, if:**
    - Has authority type **Hive Mind**
  - **Then do:**
    - **Enable special project:**
      - Name: Merge Request
      - Owner: ROOT

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

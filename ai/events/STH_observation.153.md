# Impact of Hidden Deals

- **Type:** Event
- **ID:** `STH_observation.153`
- **Listed in:** [Events > STH_observation](https://www.stnewhorizons.org/ai/events/groups/sth-observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.153](https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.153)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_observation` (faction: generic, category: misc, 12 events)
- **Title:** Impact of Hidden Deals (text key `STH_observation.153.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The 'Secret Society' on \[FromFrom.GetName\] has been exposed as nothing more than a laugh and a joke by the media companies and news outlets, which are now under mostly our control thanks to the additional manpower provided. Rumours of a \[Root.GetSpeciesName\] takeover of their planet has been relegated to the shunned conspiracy theorists in society.

Meanwhile, our operatives in control of the \[FromFrom.Owner.GetName\]'s media outlets has dramatically increased our sway over the population. Hail Romulus.

**Condition** (this text is used if):

- Country flag *"romulan_star_empire"* is set

## Description variant 2 of 4

After some careful threatening of the lobes of the Ferengi in charge of the absurd religious uprising, the vast cargo cult following on \[From.GetName\] has been commanded to give up their worldly possessions and to return back to their regular workaday lives. An extremely profitable venture.

**Condition** (this text is used if):

- Country flag *"ferengi_alliance"* is set

## Description variant 3 of 4

Massive explosions across \[FromFrom.GetName\], striking at civilian and military institutions, has struck fear into the heart of the \[FromFrom.Owner.GetSpeciesName\] and made the \[FromFrom.Owner.GetName\] government look weak and ineffective.

Local media groups filmed our brave \[Root.GetSpeciesName\] troops as they struck back at the dissident groups 'responsible' for these explosions, and in a stunning display of military prowess brought all the terrorists to justice.

The population on \[From.GetName\] is extremely pleased with the order and safety that our troopers bring, and many businesses and groups are offering to defray the cost of entertaining our troops.

**Condition** (this text is used if):

- Country flag *"cardassian_union"* is set

## Description variant 4 of 4

The rapid dispersion of medical supplies and equipment throughout \[FromFrom.GetName\] has stopped the deadly disease in its tracks, and support for the dissident groups has all but faded away. Many of the former protestors have had their minds changed by the free and open healthcare available to them now that Starfleet medical is on the scene.

**Condition** (this text is used if):

- Country flag *"united_federation_of_planets"* is set

## Options (4)

1. Control through social division. Excellent.
2. Anything worth doing is worth doing for money.
3. A textbook execution.
4. Excellent. We did what we could.

## Option 1 of 4: Control through social division. Excellent.

Button text key: `STH_observation.153.rom.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set

### Effects

- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Warp Capable Empire Federation Membership
    - +25 Add Situation Progress

## Option 2 of 4: Anything worth doing is worth doing for money.

Button text key: `STH_observation.153.fer.a`

### Shows if

The option is only shown if:

- Country flag *"ferengi_alliance"* is set

### Effects

- Small Fixed Latinum Reward: **yes**
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Warp Capable Empire Federation Membership
    - -15 Add Situation Progress

## Option 3 of 4: A textbook execution.

Button text key: `STH_observation.153.car.a`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set

### Effects

- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Warp Capable Empire Federation Membership
    - +25 Add Situation Progress

## Option 4 of 4: Excellent. We did what we could.

Button text key: `STH_observation.153.fed.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Warp Capable Empire Federation Membership
    - +25 Add Situation Progress

## Triggered By (1)

Events that fire this event:

- [Hidden Dealings](https://www.stnewhorizons.org/ai/events/STH_observation.152.md) (`STH_observation.152`) - via option 1 "Send as many as is required.", option 2 "Send for the Eliminators! Pay what it takes to stop them!", option 3 "Send a large kemocite shipment. Hit every target.", option 4 "Cure this disease and provide a large amount of medical supplies."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Hidden Dealings](https://www.stnewhorizons.org/ai/events/STH_observation.152.md) (`STH_observation.152`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Hidden Dealings](https://www.stnewhorizons.org/ai/events/STH_observation.152.md) (`STH_observation.152`)
- depth 1: [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) (`STH_observation.153`) <- **this event**
- depth 1: [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) (`STH_observation.154`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

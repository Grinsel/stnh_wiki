# Impact of Hidden Deals

- **Type:** Event
- **ID:** `STH_observation.154`
- **Listed in:** [Events > STH_observation](https://www.stnewhorizons.org/ai/events/groups/sth-observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.154](https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.154)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_observation` (faction: generic, category: misc, 12 events)
- **Title:** Impact of Hidden Deals (text key `STH_observation.154.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Disaster has struck our organisation on \[FromFrom.GetName\]. The 'Secret Society' issue has fully exposed many of our operatives working on the surface after a large investigation by the \[FromFrom.Owner.GetSpeciesNamePlural\] intelligence services. Rumours of a \[Root.GetSpeciesName\] takeover of their planet has been solidified due to the evidence found, and the formerly shunned conspiracy theorists have been hailed as heroes.

Meanwhile, many of our shell companies used to subvert local government have been uncovered too, and our operatives that remain have gone into hiding as our sway over the population fades. This will set back our operation by a few years.

**Condition** (this text is used if):

- Country flag *"romulan_star_empire"* is set

## Description variant 2 of 4

After vast amounts of bribery given to the \[Root.GetSpeciesName\] in charge of the absurd religious uprising, the vast cargo cult following on \[FromFrom.GetName\] has instead risen up against our business interests, forcing numerous outlets and businesses to close, whilst the \[Root.GetSpeciesName\] cult founders laugh at our ineptitude and rake in all the wealth.

Whilst our traders are regretful that this will set back our plans for the \[FromFrom.GetName\] for years, there is a grudging respect for the business acumen utilised by the entrepreneurial founders.

**Condition** (this text is used if):

- Country flag *"ferengi_alliance"* is set

## Description variant 3 of 4

Disaster has struck our organisation on \[FromFrom.GetName\]. The dissidents have uncovered our plan to blame the terrorist attacks on them, and have exposed our shipment of kemocite to the \[FromFrom.Owner.GetName\] government!

This has caused a major setback to our plans here on \[FromFrom.GetName\] whilst we attempt to blame it on rogue elements of our military. Meanwhile, many of our shell companies used to subvert local government have been uncovered too, and our other operatives that remain have gone into hiding as our sway over the population fades. This will set back our operation by a few years.

**Condition** (this text is used if):

- Country flag *"cardassian_union"* is set

## Description variant 4 of 4

The rapid dispersion of medical supplies and equipment throughout \[FromFrom.GetName\] has stopped the deadly disease in its tracks, though this has riled up the protestors rather than quelled them, as they now yell that the \[FromFrom.Owner.GetSpeciesNamePlural\] will become dependent on the \[Root.GetName\] and will lose their independence if they become reliant on us. Many of the more extreme protestors have even broached the idea that we used our advanced medical technology to create the disease in the first place. This will set back Federation membership by a few years.

**Condition** (this text is used if):

- Country flag *"united_federation_of_planets"* is set

## Options (4)

1. This is a large setback.
2. Inconceivable! Never spend more for an acquisition than you have to...
3. This is a large setback.
4. Unfortunate. We did what we could.

## Option 1 of 4: This is a large setback.

Button text key: `STH_observation.154.rom.a`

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
    - -25 Add Situation Progress

## Option 2 of 4: Inconceivable! Never spend more for an acquisition than you have to...

Button text key: `STH_observation.154.fer.a`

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
    - -25 Add Situation Progress

## Option 3 of 4: This is a large setback.

Button text key: `STH_observation.154.car.a`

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
    - -25 Add Situation Progress

## Option 4 of 4: Unfortunate. We did what we could.

Button text key: `STH_observation.154.fed.a`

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
    - -50 Add Situation Progress

## Triggered By (1)

Events that fire this event:

- [Hidden Dealings](https://www.stnewhorizons.org/ai/events/STH_observation.152.md) (`STH_observation.152`) - via option 1 "Send as many as is required.", option 2 "Send for the Eliminators! Pay what it takes to stop them!", option 3 "Send a large kemocite shipment. Hit every target.", option 4 "Cure this disease and provide a large amount of medical supplies."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Hidden Dealings](https://www.stnewhorizons.org/ai/events/STH_observation.152.md) (`STH_observation.152`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Hidden Dealings](https://www.stnewhorizons.org/ai/events/STH_observation.152.md) (`STH_observation.152`)
- depth 1: [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) (`STH_observation.153`)
- depth 1: [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) (`STH_observation.154`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Hidden Dealings

- **Type:** Event
- **ID:** `STH_observation.152`
- **Listed in:** [Events > STH_observation](https://www.stnewhorizons.org/ai/events/groups/sth-observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.152](https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.152)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_observation` (faction: generic, category: misc, 12 events)
- **Title:** Hidden Dealings (text key `STH_observation.152.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Many news outlets and media conglomerates on \[From.GetName\] are pushing stories about \[Root.GetSpeciesName\] operatives forming a secret society in order to secretly subvert and take over the \[From.GetName\] government! Whilst utterly true, this 'conspiracy' theory must be quelled before it gains any serious traction amongst the populace.

Our operatives on \[From.GetName\] are requesting more manpower in order to combat the spread of rumours and lies coming from the media, and to ensure that our own tracks are covered.

**Condition** (this text is used if):

- Country flag *"romulan_star_empire"* is set

## Description variant 2 of 4

Many of the poorer citizens in the northern hemisphere of \[From.GetName\] have recently begun to worship a strange cult which has been propagated by entrepreneurial \[Root.GetSpeciesName\] traders using advanced technology against our direct orders, forming a secret religion in order to secretly subvert and take steal riches from the government! Whilst otherwise a worthy business endeavour, this 'religious' cult must be quelled before it gains any serious traction amongst the populace and subverts our market forces!

Our Liquidators on \[From.GetName\] are requesting more latinum in order to stop these rogue traders, and recover their stolen wealth.

**Condition** (this text is used if):

- Country flag *"ferengi_alliance"* is set

## Description variant 3 of 4

Dissident groups have been infiltrated, riled up and made a target of by our operatives, and rumours that they are looking to target important civilian sites around the planet have been placed in the ears of the most important leaders on \[From.GetName\]. Key locations have been identified that are of important to the cultural heritage of the \[From.Owner.GetName\], which makes them a prime target for destruction.

Our operatives on \[From.GetName\] are requesting a large supply of explosive material in order to frame these dissidents for these attacks, whilst simultaneously allowing Cardassian forces to capture the 'perpetrators', showcasing that only Cardassian order can bring safety to the government of \[From.Owner.GetName\].

**Condition** (this text is used if):

- Country flag *"cardassian_union"* is set

## Description variant 4 of 4

A rare disease, unrelated to our first contact, is spreading rapidly across the unified world of \[From.GetName\]. Many media outlets and political groups on \[From.GetName\] have blamed us for the fatalities and repeatedly suggested that the \[From.Owner.GetName\] government will be better off alone rather than as part of the \[Root.GetName\], as we have not shared our advanced medical technology with them. Protests have begun to spread in several major locations across \[From.GetName\], whilst the local government forces are attempting to quell the more violent areas.

Our diplomats on \[From.GetName\] are requesting a large supply of medical research and equipment to be provided to the local hospitals in order to combat this disease, and to showcase our generosity and welfare to the populace.

**Condition** (this text is used if):

- Country flag *"united_federation_of_planets"* is set

## Options (12)

1. Send as many as is required.
2. Send for the Eliminators! Pay what it takes to stop them!
3. Send a large kemocite shipment. Hit every target.
4. Cure this disease and provide a large amount of medical supplies.
5. We can spare a few to minimise the damage.
6. Bribe the Ferengi to stop their cult.
7. Send a small amount of kemocite. Target only the key structures.
8. Aid their researchers, but let them find the cure.
9. Request denied, let them believe what they will.
10. Never spend more for an acquisition than you have to. Do nothing.
11. Supplies are needed elsewhere. Request denied.
12. Until they join the \[Root.GetName\], this is their problem.

## Option 1 of 12: Send as many as is required.

Button text key: `STH_observation.152.rom.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set
- **Resource Stockpile Compare:**
  - Resource: Trained Officers
  - Value: more than 250

### Effects

- Gain Trained Officers -250
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_observation.153](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) after 20 days (random delay up to 10 days)
    - **20:**
      - Trigger event [STH_observation.154](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) after 20 days (random delay up to 10 days)

### Triggers events

- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) (`STH_observation.153`)
- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) (`STH_observation.154`)

## Option 2 of 12: Send for the Eliminators! Pay what it takes to stop them!

Button text key: `STH_observation.152.fer.a`

### Shows if

The option is only shown if:

- Country flag *"ferengi_alliance"* is set
- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 50

### Effects

- Gain Latinum -50
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_observation.153](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) after 20 days (random delay up to 10 days)
    - **20:**
      - Trigger event [STH_observation.154](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) after 20 days (random delay up to 10 days)

### Triggers events

- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) (`STH_observation.153`)
- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) (`STH_observation.154`)

## Option 3 of 12: Send a large kemocite shipment. Hit every target.

Button text key: `STH_observation.152.car.a`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set
- **Resource Stockpile Compare:**
  - Resource: Kemocite
  - Value: more than 50

### Effects

- Medium Fixed Kemocite Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_observation.153](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) after 20 days (random delay up to 10 days)
    - **20:**
      - Trigger event [STH_observation.154](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) after 20 days (random delay up to 10 days)

### Triggers events

- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) (`STH_observation.153`)
- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) (`STH_observation.154`)

## Option 4 of 12: Cure this disease and provide a large amount of medical supplies.

Button text key: `STH_observation.152.fed.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- **Resource Stockpile Compare:**
  - Resource: Cordrazine
  - Value: more than 50

### Effects

- Gain Cordrazine -50
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_observation.153](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) after 20 days (random delay up to 10 days)
    - **20:**
      - Trigger event [STH_observation.154](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) after 20 days (random delay up to 10 days)

### Triggers events

- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) (`STH_observation.153`)
- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) (`STH_observation.154`)

## Option 5 of 12: We can spare a few to minimise the damage.

Button text key: `STH_observation.152.rom.b`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set
- **Resource Stockpile Compare:**
  - Resource: Trained Officers
  - Value: more than 50

### Effects

- Small Fixed Crew Cost: **yes**
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Warp Capable Empire Federation Membership
    - -5 Add Situation Progress

## Option 6 of 12: Bribe the Ferengi to stop their cult.

Button text key: `STH_observation.152.fer.b`

### Shows if

The option is only shown if:

- Country flag *"ferengi_alliance"* is set
- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 5

### Effects

- Gain Latinum -5
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Warp Capable Empire Federation Membership
    - -5 Add Situation Progress

## Option 7 of 12: Send a small amount of kemocite. Target only the key structures.

Button text key: `STH_observation.152.car.b`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set
- **Resource Stockpile Compare:**
  - Resource: Kemocite
  - Value: more than 10

### Effects

- Tiny Fixed Minerals Cost: **yes**
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Warp Capable Empire Federation Membership
    - -5 Add Situation Progress

## Option 8 of 12: Aid their researchers, but let them find the cure.

Button text key: `STH_observation.152.fed.b`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 5

### Effects

- Gain Influence -5
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Warp Capable Empire Federation Membership
    - +50 Add Situation Progress

## Option 9 of 12: Request denied, let them believe what they will.

Button text key: `STH_observation.152.rom.c`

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

## Option 10 of 12: Never spend more for an acquisition than you have to. Do nothing.

Button text key: `STH_observation.152.fer.c`

### Shows if

The option is only shown if:

- Country flag *"ferengi_alliance"* is set

### Effects

- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Warp Capable Empire Federation Membership
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Warp Capable Empire Federation Membership
    - -25 Add Situation Progress

## Option 11 of 12: Supplies are needed elsewhere. Request denied.

Button text key: `STH_observation.152.car.c`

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

## Option 12 of 12: Until they join the \[Root.GetName\], this is their problem.

Button text key: `STH_observation.152.fed.c`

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
    - -25 Add Situation Progress

## Triggers (2)

Events this event fires:

- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) (`STH_observation.153`) - from option 1, option 2, option 3, option 4
- [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) (`STH_observation.154`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Hidden Dealings](https://www.stnewhorizons.org/ai/events/STH_observation.152.md) (`STH_observation.152`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Hidden Dealings](https://www.stnewhorizons.org/ai/events/STH_observation.152.md) (`STH_observation.152`) <- **this event**
- depth 1: [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.153.md) (`STH_observation.153`)
- depth 1: [Impact of Hidden Deals](https://www.stnewhorizons.org/ai/events/STH_observation.154.md) (`STH_observation.154`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

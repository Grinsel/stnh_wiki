# Art of the Deal

- **Type:** Event
- **ID:** `STH_observation.150`
- **Listed in:** [Events > STH_observation](https://www.stnewhorizons.org/ai/events/groups/sth-observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.150](https://www.stnewhorizons.org/events.html?namespace=STH_observation&selectedEvent=STH_observation.150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_observation` (faction: generic, category: misc, 12 events)
- **Title:** Art of the Deal (text key `STH_observation.150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `STH_observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Our operatives on \[From.GetName\] are requesting further resources and supplies in order to secure the loyalties of key members of the \[From.Owner.GetName\] government. Whilst they can continue to operate with their current budget, additional funding should speed up the process of annexing the \[From.Owner.GetName\] into our empire.

**Condition** (this text is used if):

- Country flag *"romulan_star_empire"* is set

## Description variant 2 of 4

Traders on \[From.GetName\] are coming up against obstinate politicians who are talking about imposing 'tariffs' and 'taxes' upon our erstwhile hardworking businesses!

Some well placed latinum in the right hands could soon placate the \[From.GetName\] government. Eliminators will be on hand to ensure the additional funding should speed up the process of monopolising their economy and forcing the \[From.Owner.GetName\] into our empire.

**Condition** (this text is used if):

- Country flag *"ferengi_alliance"* is set

## Description variant 3 of 4

Obsidian Order operatives on \[From.GetName\] have located some strategic sites around the planet which would be the ideal place for military outposts and fortresses. Some subtly smuggled in materials could be used to construct hidden military outposts across the planet.

Some well placed tunnel networks under the largest cities should also provide security for our operatives, and convince the \[From.Owner.GetName\] government that they have a safe haven against any rebel activity.

**Condition** (this text is used if):

- Country flag *"cardassian_union"* is set

## Description variant 4 of 4

Many citizens of the independence movement on \[From.GetName\] have begun protests against what they see as Federation meddling in their affairs. Exerting further diplomatic pressure and offering concessions to the \[From.GetName\] government may placate these protests.

Alternatively, we could let the protests run their course, and instead focus our efforts elsewhere.

**Condition** (this text is used if):

- Country flag *"united_federation_of_planets"* is set

## Options (12)

1. Ensure that the Tal Shiar is well funded.
2. Tariffs at spaceports? Buy their spaceports!
3. Fortify all key locations.
4. High expenditure. Meet these protestors face to face.
5. Fund only their most important request.
6. Fine, but not one strip more than required!
7. Fortify only one central location.
8. Subtle diplomatic measures only.
9. Request denied.
10. They'll not get a single strip!
11. A waste of resources.
12. Whilst disappointing, it is their right.

## Option 1 of 12: Ensure that the Tal Shiar is well funded.

Button text key: `STH_observation.150.rom.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 250

### Effects

- Gain Energy Credits -250
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Minor Empire Integration
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Minor Empire Integration
    - +10 Add Situation Progress

## Option 2 of 12: Tariffs at spaceports? Buy their spaceports!

Button text key: `STH_observation.150.fer.a`

### Shows if

The option is only shown if:

- Country flag *"ferengi_alliance"* is set
- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 25

### Effects

- Small Fixed Latinum Cost: **yes**
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Minor Empire Integration
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Minor Empire Integration
    - +10 Add Situation Progress

## Option 3 of 12: Fortify all key locations.

Button text key: `STH_observation.150.car.a`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set
- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: more than 300

### Effects

- Gain Minerals -250
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Minor Empire Integration
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Minor Empire Integration
    - +10 Add Situation Progress

## Option 4 of 12: High expenditure. Meet these protestors face to face.

Button text key: `STH_observation.150.fed.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set
- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: more than 50

### Effects

- Small Fixed Influence Cost: **yes**
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Minor Empire Integration
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Minor Empire Integration
    - +10 Add Situation Progress

## Option 5 of 12: Fund only their most important request.

Button text key: `STH_observation.150.rom.b`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 50

### Effects

- Tiny Fixed Energy Cost: **yes**
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Minor Empire Integration
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Minor Empire Integration
    - +15 Add Situation Progress

## Option 6 of 12: Fine, but not one strip more than required!

Button text key: `STH_observation.150.fer.b`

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
    - Is Situation Type: Minor Empire Integration
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Minor Empire Integration
    - +15 Add Situation Progress

## Option 7 of 12: Fortify only one central location.

Button text key: `STH_observation.150.car.b`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set
- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: more than 100

### Effects

- Gain Minerals -100
- **If the following is true:**
  - **Any Situation:**
    - Is Situation Type: Minor Empire Integration
- **Then do:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Minor Empire Integration
    - +15 Add Situation Progress

## Option 8 of 12: Subtle diplomatic measures only.

Button text key: `STH_observation.150.fed.b`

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
    - +15 Add Situation Progress

## Option 9 of 12: Request denied.

Button text key: `STH_observation.150.rom.c`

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
    - -10 Add Situation Progress

## Option 10 of 12: They'll not get a single strip!

Button text key: `STH_observation.150.fer.c`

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
    - -10 Add Situation Progress

## Option 11 of 12: A waste of resources.

Button text key: `STH_observation.150.car.c`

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
    - -10 Add Situation Progress

## Option 12 of 12: Whilst disappointing, it is their right.

Button text key: `STH_observation.150.fed.c`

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

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

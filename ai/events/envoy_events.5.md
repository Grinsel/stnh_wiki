# A Most Irritating Envoy

- **Type:** Event
- **ID:** `envoy_events.5`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.5](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** A Most Irritating Envoy (text key `envoy_events.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_assembly_fight` ([image](https://www.stnewhorizons.org/pictures/assembly_fight.webp))
- **Source file:** `envoy_events.txt`

## Description

The \[envoy_source.GetAdj\] envoy, \[event_envoy.GetName\], has been exasperatingly tiresome in \[event_envoy.GetHerHis\] efforts to represent \[envoy_source.GetAdj\] interests in \[Root.Capital.GetName\]. Right from \[event_envoy.GetHerHis\] first arrival, \[event_envoy.GetSheHe\] \[event_envoy.GetHasHave\] shown unremitting hostility towards the \[Root.GetGovernmentName\], unleashing an almost constant barrage of objections to our policies and actions. So great an irritation \[event_envoy.GetHasHave\] \[event_envoy.GetSheHe\] been that few would weep to see the back of \[event_envoy.GetHerHim\], and we have heard whispers that a group of \[Root.GetAdj\] loyalists are plotting to expedite \[event_envoy.GetHerHis\] demise.

Allowing this scheme to succeed would certainly be convenient, but allowing foreign dignitaries to be assassinated in our realm might not be the best of looks.

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- Is not an Assimilator
- Is Infester: **no**
- Is not a Gestalt Consciousness
- **Not:** Has **Fanatic Egalitarian** ethic
- **Not:** Country flag *"recent_envoy_event"* is set
- **For any relation where:**
  - Is Harming Relations With: Root
  - **For any envoy where:**
    - **Has Envoy Task:**
      - Task: Harm Relations
      - **Target:** root
  - Is not a Gestalt Consciousness
  - **Not:** Country flag *"recent_envoy_event"* is set
- **Any Pop Faction:**
  - **Not:** Is Pop Faction Type: Progressive
  - **Not:** Is Pop Faction Type: Prosperity
  - **Not:** Is Pop Faction Type: Xenoist
  - Is Owner Ethic Pop Faction: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_envoy_event"* (5400 days)
- **Random Relation:**
  - **Where:**
    - Is Harming Relations With: Root
    - **For any envoy where:**
      - **Has Envoy Task:**
        - Task: Harm Relations
        - **Target:** root
    - Is not a Gestalt Consciousness
    - **Not:** Country flag *"recent_envoy_event"* is set
  - Remember this as target *"envoy_source"*
  - **Pick a random envoy:**
    - **Where:**
      - **Has Envoy Task:**
        - Task: Harm Relations
        - **Target:** root
    - Remember this as target *"event_envoy"*

## Options (2)

1. We will not stoop to such measures. Snuff out the plot!
2. Let us be rid of this troublesome envoy.

## Option 1 of 2: We will not stoop to such measures. Snuff out the plot!

Button text key: `envoy_events.5.A`

### Effects

- Tiny Fixed Influence Cost: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x2)** if
  - Is Egalitarian OR Is Xenophile OR Is Pacifist

## Option 2 of 2: Let us be rid of this troublesome envoy.

Button text key: `envoy_events.5.B`

### Effects

- **Random Pop Faction:**
  - **Where:**
    - **Not:** Is Pop Faction Type: Progressive
    - **Not:** Is Pop Faction Type: Prosperity
    - **Not:** Is Pop Faction Type: Xenoist
    - Is Owner Ethic Pop Faction: **yes**
  - Apply modifier **"Protected Our Interests"** for 3600 days
- **Target "envoy source":**
  - **Tooltip info:**
    - Apply opinion modifier *"opinion_kills_envoys"* towards The root scope
  - ***Behind the scenes:***
    - Trigger event [envoy_events.6](https://www.stnewhorizons.org/ai/events/envoy_events.6.md) after 5 days
    - Set country flag *"recent_envoy_event"* (5400 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - Is Authoritarian OR Is Xenophobe OR Is Militarist
- **More likely (x2)** if Is Rival: Event Target:Envoy Source

### Triggers events

- [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/envoy_events.6.md) (`envoy_events.6`)

### Flags set

`recent_envoy_event`

## Triggers (1)

Events this event fires:

- [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/envoy_events.6.md) (`envoy_events.6`) - from option 2

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [A Most Irritating Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.5.md) (`envoy_events.5`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A Most Irritating Envoy](https://www.stnewhorizons.org/ai/events/envoy_events.5.md) (`envoy_events.5`) <- **this event**
- depth 1: [Murder on \[From.Capital.GetName\]!](https://www.stnewhorizons.org/ai/events/envoy_events.6.md) (`envoy_events.6`)

## Flags set by this event

`recent_envoy_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

# Scandalous Insult

- **Type:** Event
- **ID:** `envoy_events.100`
- **Listed in:** [Events > envoy_events](https://www.stnewhorizons.org/ai/events/groups/envoy-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.100](https://www.stnewhorizons.org/events.html?namespace=envoy_events&selectedEvent=envoy_events.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `envoy_events` (faction: generic, category: misc, 21 events)
- **Title:** Scandalous Insult (text key `envoy_events.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_assembly_fight` ([image](https://www.stnewhorizons.org/pictures/assembly_fight.webp))
- **Source file:** `envoy_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

We have caught a delegate from the \[scandalous_insult_country.GetName\] in a rare blunder, letting slip their empire's true feelings about us to another, anonymous party. More than the usual political mud-slinging: these amount to an outright insult, as it appears we are the subjects of fierce ridicule amongst \[scandalous_insult_country.GetAdj\] society.

Whether or not we pay any mind to this baseless slander: diplomacy and pride would demand that we stand our ground.

**Condition** (this text is used if):

- **None of these:**
  - Is Unfriendly: **yes**
  - Is Xenophobe
- **Target "scandalous insult country":**
  - Is not a Gestalt Consciousness

## Description variant 2 of 3

A delegate from the \[scandalous_insult_country.GetName\] has let slip their gestalt's true feelings about us, apparently when in conference with other, anonymous parties. Given how petty it must be for a combined consciousness to even contemplate so-called 'political mud-slinging', these strike us as an absurd and potent insult.

Whether or not we pay any mind to this baseless slander: diplomacy and pride would demand that we stand our ground against this bizarre \[scandalous_insult_country.GetAdj\] behavior.

**Condition** (this text is used if):

- **None of these:**
  - Is Unfriendly: **yes**
  - Is Xenophobe
- **Target "scandalous insult country":**
  - Is a Gestalt Consciousness

## Description variant 3 of 3

A delegate from the \[scandalous_insult_country.GetName\] has dared to let slip their pitiful empire's true feelings about us, apparently while in conference with other, anonymous parties.

This absurd insult seeks to belittle us, and whether or not we pay any mind to this baseless slander: pride demands that we not stand for it.

**Condition** (this text is used if):

- Is Unfriendly: OR Is Xenophobe

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **Any one of:**
  - Target "scandalous insult country" exists
  - **All of:**
    - **Not:** Target "scandalous insult country" exists
    - **Not:** Country flag *"recent_envoy_event"* is set
- **Any one of:**
  - Target "scandalous insult country" exists
  - **For any playable country where:**
    - **Not:** Is the same as The root scope
    - **Any one of:**
      - **All of:**
        - Is a Galactic Community member
        - **ROOT:**
          - Is a Galactic Community member
        - **For any envoy where:**
          - **Has Envoy Task:**
            - Task: Galactic Community
      - **All of:**
        - Has Federation: **yes**
        - **The federation:**
          - Is the same as The root scope -> The federation
        - **For any envoy where:**
          - **Has Envoy Task:**
            - Task: In Federation
      - Is Improving Relations With: Root

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "scandalous insult country" exists
- **Then do:**
  - **Random Playable Country:**
    - **Where:**
      - **Not:** Is the same as The root scope
      - **Any one of:**
        - **All of:**
          - Is a Galactic Community member
          - **ROOT:**
            - Is a Galactic Community member
          - **For any envoy where:**
            - **Has Envoy Task:**
              - Task: Galactic Community
        - **All of:**
          - Has Federation: **yes**
          - **The federation:**
            - Is the same as The root scope -> The federation
          - **For any envoy where:**
            - **Has Envoy Task:**
              - Task: In Federation
        - Is Improving Relations With: Root
    - Remember this as target *"scandalous_insult_country"*
- **Target "scandalous insult country":**
  - Remember this as target *"offended_party"*
- Set country flag *"recent_envoy_event"* (2160 days)
- **Set Espionage Diplo Incident Success Flag:**
  - FLAG: Insulting Envoy

## Options (2)

1. This is an outrage!
2. We are above such antics. Ignore them.

## Option 1 of 2: This is an outrage!

Button text key: `envoy_events.100.a`

### Effects

- Apply opinion modifier *"opinion_smear_campaign_insulted"* towards Target "scandalous insult country"
- **If the following is true:**
  - **Target "scandalous insult country":**
    - Has Federation: **yes**
    - **The federation:**
      - Is the same as The root scope -> The federation
- **Then do:**
  - **The federation:**
    - -10 Add Cohesion
- ***Behind the scenes:***
  - **Target "scandalous insult country":**
    - Trigger event [envoy_events.101](https://www.stnewhorizons.org/ai/events/envoy_events.101.md) after 1 days

### Triggers events

- [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.101.md) (`envoy_events.101`)

## Option 2 of 2: We are above such antics. Ignore them.

Button text: We are above such antics. Ignore them. (key `envoy_events.100.b`)

This button text is used if:

- **None of these:**
  - Is Unfriendly: **yes**
  - Is Spiritualist

### Shows if

The option is only shown if:

- Is Xenophile OR Is Pacifist OR Is Spiritualist OR Is a Gestalt Consciousness

### Effects

- Gain Influence -10

## Triggered By (1)

Events that fire this event:

- [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`) - via option 1 "Excellent."

## Triggers (1)

Events this event fires:

- [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.101.md) (`envoy_events.101`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Scandalous Insult](https://www.stnewhorizons.org/ai/events/envoy_events.100.md) (`envoy_events.100`) <- **this event**

## Flags set by this event

`recent_envoy_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

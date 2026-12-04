# Status Quo Peace with the \[From.GetName\]

- **Type:** Event
- **ID:** `action.39`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.39](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Status Quo Peace with the \[From.GetName\] (text key `action.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `on_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Very well. No winner, no victor. Only lost lives, lost scrap...

**Condition** (this text is used if):

- **Hidden:From:**
  - Target "ratling country" exists
  - Is the same empire as Target "ratling country"

## Description variant 2 of 2

No text of its own (the text is chosen inside the condition below).

**Condition** (this text is used if):

- **Hidden:From:**
  - **Depending on:**
    - Trigger: Has Ai Personality
    - **Honorbound Warriors:**
      - A war without a clear winner is a tragic and shameful sight, but sometimes unavoidable. Let us fight again another day.
    - **Ruthless Capitalists:**
      - We will agree to end this conflict as the borders currently stand.
    - **Peaceful Traders:**
      - A return to the normal state of things and resumption of peacetime activities would be best for all parties.
    - **Hegemonic Imperialists:**
      - The circumstances dictate that we put an end to this war. The \[This.GetName\] has better things to do than pursue this conflict indefinitely.
    - **Federation Builders:**
      - We hope ceasing hostilities will open up for new diplomatic dialogue between the \[Root.GetName\] and the \[This.GetName\].
    - **Xenophobic Isolationists:**
      - As much as we hate to see you escape unpunished, we hope you miserable \[Root.GetSpeciesNamePluralInsult\] have at least learned to stay out of our business.
    - **Hive Mind:**
      - The \[This.GetName\] needs time to recuperate. We have agreed to end our conflict here.
    - **Migrating Flock:**
      - With no further demands on either side, we hope that the healing process can be shortened. Do not resent the \[This.GetSpeciesName\] for what has been done.
    - **Evangelising Zealots:**
      - We are forced to put an end to this without delivering proper justice, but you cannot escape the divine punishment that will befall you.
    - **Fanatic Purifiers:**
      - Consider this a ceasefire. We have not given up on our mission to eradicate the \[Root.GetSpeciesName\].
    - **Democratic Crusaders:**
      - Negotiating a truce can be seen as the first step towards a diplomatic conversation about the liberties of the \[Root.GetAdj\] people.
    - **Slaving Despots:**
      - Lazy \[Root.GetSpeciesNamePlural\] wouldn't be any good to us even as slaves. Peace might be the best option after all.
    - **Decadent Hierarchy:**
      - A thoroughly dull ending to a thoroughly dull war. Let us return to the better things in life.
    - **Erudite Explorers:**
      - Ending the war now with no further concessions on either side is the most rational course of action, judging by its current state.
    - **Spiritual Seekers:**
      - If you would try to further take from us, or we from you, an imbalance would be created that cannot be corrected. A peace deal ensures continued spiritual equilibrium.
    - **Harmonious Hierarchy:**
      - The \[This.GetAdj\] people has agreed to bring an end to this war, effective immediately.
    - **Fallen Empire Spiritualist:**
      - For now, we will have peace, but there will be no peace in your future if you violate the holy sites.
    - **Fallen Empire Materialist:**
      - We cannot demand anything further of you, but we implore you, consider our wisdom and what may happen if you ignore it.
    - **Fallen Empire Xenophobe:**
      - You deserve to be utterly crushed, but you do not deserve our valuable time. Peace seems unavoidable after all.
    - **Fallen Empire Xenophile:**
      - We let ourselves get too involved in this. Let us pretend as if it never happened, and hope it does not happen again.
    - **Awakened Fallen Empire Spiritualist:**
      - For now, we will have peace, but there will be no peace in your future if you violate the holy sites.
    - **Awakened Fallen Empire Materialist:**
      - We cannot demand anything further of you, but we implore you, consider our wisdom and what may happen if you ignore it.
    - **Awakened Fallen Empire Xenophobe:**
      - You deserve to be utterly crushed, but you do not deserve our valuable time. Peace seems unavoidable after all.
    - **Awakened Fallen Empire Xenophile:**
      - We let ourselves get too involved in this. Let us pretend as if it never happened, and hope it does not happen again.
    - **Fallen Empire Machine:**
      - Punishment process interrupted. Self-defense protocols ended.
    - **Awakened Fallen Empire Machine:**
      - Punishment process interrupted. Self-defense protocols ended.
    - **Berserk Fallen Empire Machine:**
      - \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\> \<\<ERROR\>\>
    - **Metalhead:**
      - Untrue.
    - **Fail text:**
      - This war is over. There can be no victor this time.

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Options (1)

1. We will accept this for now.

## Option 1 of 1: We will accept this for now.

Button text key: `action.39.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_status_quo`
- `on_status_quo_forced`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

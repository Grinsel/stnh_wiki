# First Contact

- **Type:** Event
- **ID:** `action.1`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.1](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.1)

This entry is split into 3 parts. Parts: [1](https://www.stnewhorizons.org/ai/events/action.1.md) | [2](https://www.stnewhorizons.org/ai/events/action.1.part-2.md) | [3](https://www.stnewhorizons.org/ai/events/action.1.part-3.md)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** First Contact (text key `action.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:contact_empire.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `on_action_events.txt`

## Description (154 variants)

The event text has 154 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 154

You hacked into us, and now you call us friend? Bah! The \[contact_empire.GetName\] will remain vigilant towards your kind.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is not homicidal
  - Is not a Gestalt Consciousness
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Caught Hacking

## Description variant 2 of 154

Our processors record unauthorized intrusion attempts from your networks. We have upgraded our firewalls to increase our security against any future threats. The \[contact_empire.GetGovernmentName\] will remain vigilant towards the organized entity designation "\[Root.GetName\]".

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is not homicidal
  - Is a Machine Empire
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Caught Hacking

## Description variant 3 of 154

Do not believe your attempt to steal our data went unnoticed, \[Root.GetSpeciesName\] - the \[contact_empire.GetGovernmentName\] sees all! We have dedicated a portion of our consciousness to watching for your future misdeeds.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is not homicidal
  - Is a Hive Mind
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Caught Hacking

## Description variant 4 of 154

Your show of hostility is very concerning, \[Root.GetSpeciesName\]. Our \[contact_empire.GetRulerTitle\] wishes to let it be known that we will not bow to your threats or intimidation.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is not Pacifist
  - Is not Xenophile
  - Is not Xenophobe OR Is the same species as The root scope
  - Is not a Gestalt Consciousness
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Hostile First Contact

## Description variant 5 of 154

Why such hostility, \[Root.GetSpeciesName\]? We mean you no harm!

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is Pacifist OR Is Xenophile
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Hostile First Contact

## Description variant 6 of 154

Hostile sapient Class-3 civilization detected, designation "\[Root.GetName\]".

Defensive protocols enabled; naval drones scrambled. Desist from your hostility, before it is too late. Failing a change of course, we will have to schedule your elimination...

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is a Machine Empire
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Hostile First Contact

## Description variant 7 of 154

We are the \[contact_empire.GetName\] and we speak as one. The Hive Mind has noted the hostility of your past actions. We have therefore designated you as a threat. Should you not cease to act as our enemy, we will have to eliminate you from our calculations...

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Hostile First Contact

## Description variant 8 of 154

Your show of hostility is very concerning, \[Root.GetSpeciesName\]. We can only assume that you are crazed \[Root.GetSpeciesNamePluralInsult\] in need of being put down by the superior \[contact_empire.GetSpeciesName\].

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is Xenophobe
  - Is not homicidal
  - Is not Pacifist
  - **Not:** Is the same species as The root scope
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Hostile First Contact

## Description variant 9 of 154

We consider your species a grave menace to our kind, \[Root.GetSpeciesName\]. Unless you can demonstrate that you are no threat to us, our past attacks will be just the start of hostilities between our civilization.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is not a Gestalt Consciousness
- **Has Opinion Modifier:**
  - Who: Event Target:Contact Empire
  - Modifier: Vivisections

## Description variant 10 of 154

Our threat detection algorithms have calculated the risk of your civilization causing harm to the \[Root.GetName\] to be intolerable. If the threat you pose cannot be otherwise mitigated, we will have to eliminate you.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is a Machine Empire
- **Has Opinion Modifier:**
  - Who: Event Target:Contact Empire
  - Modifier: Vivisections

## Description variant 11 of 154

Your kind represents a grave threat to the \[contact_empire.GetGestaltEntityName\], \[Root.GetSpeciesName\]. We have already begun forming contingencies to mitigate the risk you pose. Should this prove insufficient, further action will be necessary.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is a Hive Mind
- **Has Opinion Modifier:**
  - Who: Event Target:Contact Empire
  - Modifier: Vivisections

## Description variant 12 of 154

We will not rest until we have avenged the \[contact_empire.GetSpeciesNamePlural\] who found their deaths on your operating table, \[Root.GetSpeciesName\]!

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is not Pacifist
  - Is not a Machine Empire
  - Is not a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Vivisections

## Description variant 13 of 154

We wish you no harm, \[Root.GetSpeciesNamePlural\], but know that we do not look kindly upon our kind being subjected to unspeakable atrocities on your operating tables. You have already earned our eternal displeasure - do not push us further!

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is Pacifist
  - Is not a Machine Empire
  - Is not a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Vivisections

## Description variant 14 of 154

Why do you dismantle us, \[Root.GetSpeciesNamePlural\]? Our units were not defective.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is a Machine Empire
  - Is not a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Vivisections

## Description variant 15 of 154

The loss of our drones is no great loss to the \[contact_empire.GetName\], but the readiness of your species to resort to violence has been noted. We will not tolerate any further actions of this kind.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Vivisections

## Description variant 16 of 154

We have gathered considerable data on the inner workings of your anatomy, \[Root.GetSpeciesNamePlural\]. One might even say we know you... inside-out.

**Condition** (this text is used if):

- Is Any Mechanical Empire: **no**
- **Has Opinion Modifier:**
  - Who: Event Target:Contact Empire
  - Modifier: Vivisections

## Description variant 17 of 154

We have gathered considerable data on the inner workings of your circuitry and processors, \[Root.GetSpeciesNamePlural\]. One might even say we know you... inside-out.

**Condition** (this text is used if):

- Is Any Mechanical Empire: **yes**
- **Has Opinion Modifier:**
  - Who: Event Target:Contact Empire
  - Modifier: Vivisections

## Description variant 18 of 154

We are not your food, \[Root.GetSpeciesNamePlural\]. As a representative of the \[contact_empire.GetName\], I am authorized to warn you that any future transgressions will be met by the full force of our arms.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is not Pacifist
  - Is Lithoid: **no**
  - Is not a Machine Empire
  - Is not a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Plunging the Depths of Depravity

## Description variant 19 of 154

We are not your food, \[Root.GetSpeciesNamePlural\]. We \[contact_empire.GetSpeciesNamePlural\] lead a peaceful way of life, but we will not hesitate to defend ourselves should it become necessary.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is Pacifist
  - Is Lithoid: **no**
  - Is not a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Plunging the Depths of Depravity

## Description variant 20 of 154

Why do you dismantle us, \[Root.GetSpeciesNamePlural\]? Our units were not defective.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is a Machine Empire
  - Is Lithoid: **no**
  - Is not a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Plunging the Depths of Depravity

## Description variant 21 of 154

We hope you broke your \[Root.GetSpeciesToothNamePlural\] in your vain attempt to eat us, \[Root.GetSpeciesName\]! Know that we \[contact_empire.GetSpeciesNamePlural\] remain unbowed and will resist your kind to the last pebble.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is Lithoid: **yes**
  - Is not a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Plunging the Depths of Depravity

## Description variant 22 of 154

It is a waste to eat our drones, \[Root.GetSpeciesNamePlural\]. They were not made for that purpose, and we must firmly request that you desist.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Is a Hive Mind
  - Is not homicidal
  - **Has Opinion Modifier:**
    - Who: Root
    - Modifier: Plunging the Depths of Depravity

## Description variant 23 of 154

You were delicious, \[Root.GetSpeciesNamePlural\]. Soon, you will become part of our drones' staple diet.

**Condition** (this text is used if):

- Is Any Mechanical Empire: **no**
- **Has Opinion Modifier:**
  - Who: Event Target:Contact Empire
  - Modifier: Plunging the Depths of Depravity

## Description variant 24 of 154

The raw materials we melted your drones down to were most valuable. We anticipate that our forges will soon be filled with \[Root.GetAdj\] scrap metal.

**Condition** (this text is used if):

- Is Any Mechanical Empire: **yes**
- **Has Opinion Modifier:**
  - Who: Event Target:Contact Empire
  - Modifier: Plunging the Depths of Depravity

## Description variant 25 of 154

Your hostility is just one more reason why your kind need to be removed from the face of the galaxy, xeno scum.

**Condition** (this text is used if):

- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Has valid civic: **Fanatic Purifiers**
  - **Any one of:**
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Plunging the Depths of Depravity
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Vivisections
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Hostile First Contact

## Description variant 26 of 154

Hostile organic vermin detected.

TargetList.SwapToTailAndRemoveFromGalaxy( "\[Root.GetName\]" );

**Condition** (this text is used if):

- Is not a Machine Empire
- **Target "contact empire":**
  - Has valid civic: **Determined Exterminator**
  - **Any one of:**
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Plunging the Depths of Depravity
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Vivisections
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Hostile First Contact

## Description variant 27 of 154

Why do you attack us, designation "\[Root.GetName\]"? You are not on the target list.

**Condition** (this text is used if):

- Is a Machine Empire
- **Target "contact empire":**
  - Has valid civic: **Determined Exterminator**
  - **Any one of:**
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Plunging the Depths of Depravity
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Vivisections
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Hostile First Contact

## Description variant 28 of 154

You are right to attack us, \[Root.GetSpeciesNamePlural\], but that will not save you: you are still our prey.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Has valid civic: **Devouring Swarm**
  - **Any one of:**
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Plunging the Depths of Depravity
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Vivisections
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Hostile First Contact

## Description variant 29 of 154

Your hostility is unfortunate. We had considered sparing you, being fellow \[Root.GetSpeciesNamePlural\] as you are, but it seems you will need to be... re-educated, at the very least.

**Condition** (this text is used if):

- Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Has valid civic: **Fanatic Purifiers**
  - **Any one of:**
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Plunging the Depths of Depravity
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Vivisections
    - **Has Opinion Modifier:**
      - Who: Root
      - Modifier: Hostile First Contact

## Description variant 30 of 154

I bring greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the undisputed ruler of the \[contact_empire.GetName\]. Respect our borders and keep out of our affairs, and perhaps our mighty fleets will refrain from visiting your worlds.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Star Empire OR Has Government: Military Dictatorship OR Has Government: Martial Empire OR Has Government: Martial Dictatorship

## Description variant 31 of 154

Well met. I represent the \[contact_empire.GetName\], led by the illustrious \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. We rule our region of space under a divine mandate, and so long as you do not interfere in our spiritual affairs, our relations may remain cordial.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Monarchy OR Has Government: Theocratic Dictatorship OR Has Government: Divine Empire

## Description variant 32 of 154

We are the \[contact_empire.GetName\], minions of the wise \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Our aim is to improve ourselves through the use of technology, and whether you agree with these goals or not, we trust you will remain amicable neighbors.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Despotic Hegemony OR Has Government: Totalitarian Regime OR Has Government: Illuminated Autocracy OR Has Government: Technocratic Dictatorship

## Description variant 33 of 154

Greetings from the \[contact_empire.GetName\]. We are a peaceful nation, justly ruled by our beloved \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Whatever grievances might arise between our people in the future, we hope they can be settled through dialogue rather than violence.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Irenic Monarchy OR Has Government: Irenic Dictatorship OR Has Government: Celestial Empire

## Description variant 34 of 154

I speak on behalf of the \[contact_empire.GetName\], and I have been authorized to bring you greetings. As long as you stay out of our internal affairs and treat our great leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] with reverence, I see no reason for our diplomatic relations to sour.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of the following:**
    - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Despotic Empire OR Has Government: Feudal Empire OR Has Government: Constitutional Dictatorship OR Has Government: Enlightened Monarchy OR Has Government: Elective Monarchy

## Description variant 35 of 154

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] sends regards from the ruling council of the \[contact_empire.GetName\]. We hope for a productive relationship with your people, but be warned that our military will respond to any transgressions near our space with maximum force.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Military Junta OR Has Government: War Council OR Has Government: Citizen Stratocracy

## Description variant 36 of 154

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the rest of the religious council bids you greetings. We provide spiritual guidance to the \[contact_empire.GetName\] and our stated goal is to lead this great nation on a path to salvation. Do not cross this path and we may live in friendship.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Oligarchy OR Has Government: Holy Tribunal

## Description variant 37 of 154

Greetings. I have been chosen by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] to represent the \[contact_empire.GetName\] in all diplomatic dealings with your people. We strive to unlock the full potential of technology, and you would do well not to interfere with our pursuit of knowledge.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Executive Committee OR Has Government: Science Directorate

## Description variant 38 of 154

I am authorized to offer you cordial greetings from the \[contact_empire.GetName\]. We have built a peaceful system of government that operates under the supervision of a council led by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. May our two nations know nothing but peace.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
    - Target "ratling country" exists AND Is the same as Target "ratling country"
  - Has Government: Irenic Bureaucracy

## Description variant 39 of 154

Greetings. I speak for \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the wealthy elite of the \[contact_empire.GetName\]. We are always looking for new trading partners, and hopefully we can come to some sort of accommodation that will benefit the commerce of both our nations.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Megacorporation OR Has Government: Plutocratic Oligarchy

## Description variant 40 of 154

I represent the \[contact_empire.GetName\]. Our elected leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] hopes for peaceful relations with your people, but know that we are more than capable of defending our way of life.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Military Commissariat OR Has Government: Assembly of Clans OR Has Government: Citizen Republic

## Description variant 41 of 154

I bring greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the elected leader of the \[contact_empire.GetName\]. We believe in the right of all sapient beings to fulfill their individual spiritual needs, and we hope you share in this sentiment.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Republic

## Description variant 42 of 154

Greetings from the \[contact_empire.GetName\]. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] is our elected representative, but in truth all citizens have a voice in our government. We strive to better ourselves through technology, a desire we hope you will respect.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Direct Democracy OR Has Government: Rational Consensus

## Description variant 43 of 154

Well met, friends. We are the \[contact_empire.GetName\], a nation built on the principles of peaceful coexistence and individual freedoms. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the current head of our government, has expressed a sincere hope for a lasting friendship between our two peoples.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Moral Democracy

## Description variant 44 of 154

Greetings from the \[contact_empire.GetName\]. We are a democratic nation committed to upholding the individual freedoms of our citizens. Our elected leader, \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], hopes for a long and productive relationship with your people.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has **Xenophobe** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Xenophile** ethic
    - Has **Fanatic Xenophile** ethic
  - Has Government: Representative Democracy

## Description variant 45 of 154

Alien beings, I speak on behalf of \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the undisputed ruler of the \[contact_empire.GetName\]. Respect our borders and keep out of \[contact_empire.GetSpeciesName\] affairs, and perhaps our mighty fleets will refrain from visiting your wretched worlds.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Star Empire OR Has Government: Military Dictatorship OR Has Government: Martial Empire OR Has Government: Martial Dictatorship OR Has Government: Band of Blood
  - **None of these:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*
    - Has valid civic: **Fanatic Purifiers**
    - Has valid civic: **Devouring Swarm**

## Description variant 46 of 154

Heed this message, aliens. I represent the \[contact_empire.GetName\], led by the illustrious \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. We rule our region of space under a divine mandate, and so long as you do not mock our faith in what passes for your culture, there may be peace between us.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Theocratic Monarchy OR Has Government: Theocratic Dictatorship OR Has Government: Divine Empire OR Has Government: Sacrificial Megachurch OR Has Government: Mortal Empire
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 47 of 154

We are the \[contact_empire.GetName\], minions of the wise \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Our aim is to improve ourselves through the use of technology. Whether you agree with these goals or not, do not think to challenge us, alien.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Despotic Hegemony OR Has Government: Totalitarian Regime OR Has Government: Illuminated Autocracy OR Has Government: Technocratic Dictatorship
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 48 of 154

We are the \[contact_empire.GetName\], a peaceful nation ruled justly by our beloved \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. I do not know what barbarity your bizarre species is capable of, but we hope future grievances can be settled through dialogue rather than violence.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Irenic Monarchy OR Has Government: Irenic Dictatorship OR Has Government: Celestial Empire
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 49 of 154

I speak on behalf of the \[contact_empire.GetName\], and I come with a message for your depraved species. As long as you stay out of our internal affairs and treat our great leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] with reverence, there may yet be peace between our nations.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Despotic Empire OR Has Government: Feudal Empire OR Has Government: Constitutional Dictatorship OR Has Government: Enlightened Monarchy OR Has Government: Elective Monarchy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 50 of 154

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the ruling council of the \[contact_empire.GetName\] have instructed me to bring you this warning. Keep your ridiculous looking alien ships well away from our space, and know that our military will respond to any transgressions with maximum force.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Military Junta OR Has Government: War Council OR Has Government: Citizen Stratocracy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 51 of 154

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the rest of the religious council demands your attention, heathen creatures. We provide spiritual guidance to the \[contact_empire.GetName\] and our intention is to lead this great nation on a path to salvation. Do not defile this path with your presence, alien.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Theocratic Oligarchy OR Has Government: Holy Tribunal
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 52 of 154

Attention, alien creatures. Unfortunately, I was chosen by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] to represent the \[contact_empire.GetName\] in all diplomatic dealings with your primitive civilization. We intend to unlock technologies you cannot comprehend - do not interfere.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Executive Committee OR Has Government: Science Directorate
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 53 of 154

After much deliberation, I have been authorized to speak with you on behalf of the \[contact_empire.GetName\]. We have built a peaceful system of government that operates under the supervision of a council led by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Your alien influence is not welcome here, and we would prefer if you kept your distance.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Irenic Bureaucracy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 54 of 154

I speak for \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the wealthy elite of the \[contact_empire.GetName\]. Your alien ways are objectionable to us, but perhaps we can still engage in limited trade - assuming your inferior civilization produces anything of value.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Megacorporation OR Has Government: Plutocratic Oligarchy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 55 of 154

I represent the \[contact_empire.GetName\]. Our elected leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] would have you know that we are more than capable of defending our way of life. Do not interfere in our affairs, aliens.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Military Commissariat OR Has Government: Assembly of Clans OR Has Government: Citizen Republic
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 56 of 154

I come with a message from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the elected leader of the \[contact_empire.GetName\]. We believe in the right of all sapient beings to fulfill their individual spiritual needs, and will brook no alien interference in this matter.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Theocratic Republic
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 57 of 154

You are speaking to the \[contact_empire.GetName\]. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] is our elected representative, but in truth all citizens have a voice in our government. We strive to better ourselves through technology, a desire we do not expect primitive aliens such as yourselves to understand.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Direct Democracy OR Has Government: Rational Consensus
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 58 of 154

We are the \[contact_empire.GetName\], a nation built on the principles of peaceful isolation and individual freedoms. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the current head of our government, requests that you leave us be and pursue your nefarious alien agendas far away from our territory.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Moral Democracy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 59 of 154

I speak on behalf of the \[contact_empire.GetName\]. We are a democratic nation committed to upholding the individual freedoms of our citizens in a galaxy full of alien horrors. Our elected leader, \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], warns you not to interact with our citizens or approach our space.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic
  - Has Government: Representative Democracy
  - **Not:** Has valid civic: **Fanatic Purifiers**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 60 of 154

I bring greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the undisputed ruler of the \[contact_empire.GetName\]. Given your fascinating form, which martial techniques do your warriors employ? We wish to learn more about your species.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Star Empire OR Has Government: Military Dictatorship OR Has Government: Martial Empire OR Has Government: Martial Dictatorship
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 61 of 154

Well met, alien. I represent the \[contact_empire.GetName\], led by the illustrious \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. We rule our region of space under a divine mandate, and so long as you do not interfere in our spiritual affairs, we look forward to learning more about your culture.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Monarchy OR Has Government: Theocratic Dictatorship OR Has Government: Divine Empire OR Has Government: Sacrificial Megachurch OR Has Government: Mortal Empire
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 62 of 154

We are the \[contact_empire.GetName\], minions of the wise \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Our aim is to build an efficient society through the use of technology, and we are always keen to study new alien civilizations to see what can be learned from them.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Despotic Hegemony OR Has Government: Totalitarian Regime OR Has Government: Illuminated Autocracy OR Has Government: Technocratic Dictatorship
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 63 of 154

Fair aliens, I bring greetings from the \[contact_empire.GetName\]. We are a peaceful nation, justly ruled by our beloved \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. We hope today will mark the beginning of an era of friendship between ourselves and your fascinating species.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Irenic Monarchy OR Has Government: Irenic Dictatorship OR Has Government: Celestial Empire
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 64 of 154

I speak on behalf of the \[contact_empire.GetName\], and I bring you greetings. Our great leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] is very pleased to have made contact with your unique species, and we look forward to an exchange of culture and ideas.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Despotic Empire OR Has Government: Feudal Empire OR Has Government: Constitutional Dictatorship OR Has Government: Enlightened Monarchy OR Has Government: Elective Monarchy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 65 of 154

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] sends regards from the ruling council of the \[contact_empire.GetName\]. We hope for a productive relationship with your impressive nation, and our military has been instructed to treat all members of your species with respect.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Military Junta OR Has Government: War Council OR Has Government: Citizen Stratocracy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 66 of 154

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the rest of the religious council bids you greetings. We provide spiritual guidance to the \[contact_empire.GetName\] and our stated goal is to lead this great nation on a path to salvation. We would be honored if your great species joins us on this journey.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Oligarchy OR Has Government: Holy Tribunal
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 67 of 154

Greetings. I am honored to have been chosen by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] to represent the \[contact_empire.GetName\] in all diplomatic dealings with your fascinating species. We strive to unlock the full potential of technology, a goal we hope you find equally worthwhile.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Executive Committee OR Has Government: Science Directorate
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

Parts: [1](https://www.stnewhorizons.org/ai/events/action.1.md) | [2](https://www.stnewhorizons.org/ai/events/action.1.part-2.md) | [3](https://www.stnewhorizons.org/ai/events/action.1.part-3.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)

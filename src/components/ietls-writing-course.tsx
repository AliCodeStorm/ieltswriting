'use client';

import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import imageData from '@/lib/placeholder-images.json';

const { lineGraph, barChart, pieChart, table, processDiagram, map, multipleCharts } = imageData.ieltsCourse;

const task1Content = [
  {
    type: 'Line Graph',
    image: lineGraph,
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the question. Mention the graph type, what it shows, the units, and the time period.</p>
      <p><b>2. Overview:</b> Identify the main trends (e.g., overall increase, decrease, fluctuation). Do not include specific data.</p>
      <p><b>3. Body Paragraph 1:</b> Describe the initial data points and the most significant trend for the first few categories.</p>
      <p><b>4. Body Paragraph 2:</b> Describe the remaining categories, comparing and contrasting them with the first paragraph.</p>
    `,
    template: `
      <p><b>Introduction:</b> The line graph illustrates/compares... in terms of... from... to...</p>
      <p><b>Overview:</b> Overall, it is clear that... while...</p>
      <p><b>Body 1:</b> In the first year, the figure for X stood at... It then [verb of movement] to reach... in the final year.</p>
      <p><b>Body 2:</b> In contrast, Y started at... and followed a similar/different pattern, ending at...</p>
    `,
    examples: `
      <p><b>Band 6.5 Example:</b> The graph shows the number of people using the internet in three countries from 1999 to 2009. Overall, internet usage went up in all countries. The USA started with the most users and grew steadily. In contrast, China started low but increased very quickly.</p>
      <p><b>Band 7.5 Example:</b> The line graph illustrates the percentage of the population who used the internet in the USA, China, and India between 1999 and 2009. Overall, there was a significant upward trend in internet usage across all three nations, with China experiencing the most dramatic growth. While the USA began as the clear leader, China's user base expanded exponentially over the decade.</p>
      <p><b>Band 8.5+ Example:</b> The provided line graph meticulously charts the evolving landscape of internet penetration across three key nations—the USA, China, and India—over a ten-year period commencing in 1999. The overarching trend indicates a universal and substantial rise in internet adoption, yet the trajectories of this growth varied markedly. Notably, while the USA maintained its position as the initial frontrunner, it was China that demonstrated the most explosive expansion, transforming its digital landscape within a decade.</p>
    `,
  },
  {
    type: 'Bar Chart',
    image: barChart,
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the question. Mention the chart type, what it compares, and the categories.</p>
      <p><b>2. Overview:</b> Identify the highest and lowest values, or any significant comparisons between categories.</p>
      <p><b>3. Body Paragraph 1:</b> Group and describe the highest categories. Use comparative language.</p>
      <p><b>4. Body Paragraph 2:</b> Group and describe the lowest or remaining categories, contrasting them with the first group.</p>
    `,
    template: `
      <p><b>Introduction:</b> The bar chart shows data about... and compares...</p>
      <p><b>Overview:</b> Overall, the most significant feature is that... while the lowest was...</p>
      <p><b>Body 1:</b> Looking at the details, A and B were the most popular choices, with figures of... and... respectively.</p>
      <p><b>Body 2:</b> On the other hand, C and D were considerably lower, at just... and...</p>
    `,
    examples: `
      <p><b>Band 6.5 Example:</b> The chart shows why people moved to a certain city. The main reason was employment. The second reason was study. The least common reasons were adventure and family. </p>
      <p><b>Band 7.5 Example:</b> The bar chart illustrates the primary motivations for individuals relocating to a particular capital city. Overall, employment was overwhelmingly the most significant driver for the move, whereas adventure was the least cited factor. A clear distinction can be seen between work or study-related reasons and other personal motivations.</p>
      <p><b>Band 8.5+ Example:</b> The presented bar chart delineates the principal factors compelling migration to a specific capital city, categorized by motivation. Predominantly, the quest for employment stands out as the single most influential catalyst for relocation, dwarfing all other reasons. In stark contrast, adventure is cited as the most negligible factor, highlighting a clear dichotomy between pragmatic and lifestyle-oriented motivations.</p>
    `,
  },
  {
    type: 'Pie Chart',
    image: pieChart,
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the question, mentioning the chart type and what the percentages represent.</p>
      <p><b>2. Overview:</b> Identify the largest and smallest segments.</p>
      <p><b>3. Body Paragraph 1:</b> Describe the largest segments, combining smaller ones if they form a logical group.</p>
      <p><b>4. Body Paragraph 2:</b> Describe the remaining segments, using contrasting language.</p>
    `,
    template: `
      <p><b>Introduction:</b> The provided pie chart gives information on the proportion of...</p>
      <p><b>Overview:</b> In general, the most significant portion of the chart is taken up by... whereas the smallest is...</p>
      <p><b>Body 1:</b> The largest category, X, accounted for... percent of the total. This was followed by Y, with...</p>
      <p><b>Body 2:</b> In contrast, the remaining categories, A and B, made up a much smaller percentage, at... and... respectively.</p>
    `,
    examples: `
      <p><b>Band 6.5 Example:</b> The pie charts show the energy production from different sources in a country in 1990 and 2000. Oil was the biggest source in both years. The use of coal went down, but gas and nuclear power increased. </p>
      <p><b>Band 7.5 Example:</b> The pie charts compare the sources of energy production in a particular country for the years 1990 and 2000. Overall, oil remained the dominant energy source across the decade, while there was a noticeable shift away from coal towards gas and nuclear power. The contribution of other renewable sources remained minimal in both periods.</p>
      <p><b>Band 8.5+ Example:</b> The two pie charts meticulously break down the composition of energy generation by source in a given nation for the years 1990 and 2000. A salient feature across both periods is the sustained dominance of oil as the primary energy source. However, the decade witnessed a pronounced strategic pivot, characterized by a marked decline in the reliance on coal, which was concurrently compensated by a significant expansion in the roles of both natural gas and nuclear power.</p>
    `,
  },
   {
    type: 'Table',
    image: table,
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the information given in the title of the table.</p>
      <p><b>2. Overview:</b> Identify the main trends or key features. Look for the highest and lowest values in the columns and rows.</p>
      <p><b>3. Body Paragraphs:</b> Group the data logically. You can compare categories (rows) or features (columns). Use comparative language to highlight differences and similarities.</p>
    `,
    template: `
      <p><b>Introduction:</b> The table provides data on... comparing several categories such as...</p>
      <p><b>Overview:</b> Overall, it is evident that... had the highest figures, whereas... showed the lowest.</p>
      <p><b>Body 1:</b> Regarding A, the figure for... was..., which was significantly higher than for B, at just...</p>
      <p><b>Body 2:</b> Another interesting point is that... This contrasts with..., which...</p>
    `,
    examples: `
      <p><b>Band 6.5 Example:</b> The table shows how many people from five countries visited Australia in 2014 and 2015. The total number of visitors increased. China had the most visitors in both years. The biggest percentage increase was from India.</p>
      <p><b>Band 7.5 Example:</b> The table presents data on the number of tourists from five different countries who visited Australia in 2014 and 2015. Overall, the total volume of tourism to Australia from these nations saw an increase, with China consistently contributing the largest number of visitors. Notably, India experienced the most significant percentage growth in tourist numbers over the two-year period.</p>
      <p><b>Band 8.5+ Example:</b> The provided table meticulously quantifies inbound tourism to Australia from five specified countries during the consecutive years of 2014 and 2015. A holistic view reveals a positive growth trajectory in total visitor numbers, with China unequivocally maintaining its status as the principal source market. A particularly striking development was the exponential surge in tourist arrivals from India, which registered the highest proportional increase among all listed nations.</p>
    `,
  },
  {
    type: 'Process Diagram',
    image: processDiagram,
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the question, stating what the process is about (e.g., the life cycle of a frog, how bricks are made).</p>
      <p><b>2. Overview:</b> State the number of stages and mention the beginning and end points of the process.</p>
      <p><b>3. Body Paragraphs:</b> Describe each stage chronologically, using sequencing words (First, Next, Then, Finally). Group related stages into paragraphs.</p>
    `,
    template: `
      <p><b>Introduction:</b> The diagram illustrates the stages involved in...</p>
      <p><b>Overview:</b> Overall, the process consists of [number] distinct stages, beginning with... and culminating in...</p>
      <p><b>Body 1:</b> The first step is when... Following this, the next stage involves...</p>
      <p><b>Body 2:</b> Subsequently, ... The process concludes when...</p>
    `,
    examples: `
      <p><b>Band 6.5 Example:</b> The diagram shows how to make cement and concrete. First, limestone and clay are crushed. Then they are mixed and heated. This makes cement. To make concrete, the cement is mixed with water, sand, and gravel.</p>
      <p><b>Band 7.5 Example:</b> The diagram illustrates the manufacturing process for cement and the subsequent production of concrete. Overall, the entire procedure comprises two main phases: a multi-stage process for creating cement, which is then used as a key ingredient in a simpler four-part mix to produce concrete. The process begins with the crushing of raw materials and ends with the final concrete product.</p>
      <p><b>Band 8.5+ Example:</b> The provided schematic delineates the sequential stages inherent in the industrial production of cement, and its subsequent application in the formulation of concrete. Broadly, the end-to-end operation is bifurcated into two principal segments: the initial, more complex synthesis of cement from raw geological materials, followed by its integration into a composite mixture to yield concrete. The process is initiated with the pulverization of limestone and clay and culminates in the final, usable building material.</p>
    `,
  },
  {
    type: 'Map',
    image: map,
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the question, stating that the maps show changes to a particular area over a specific time period.</p>
      <p><b>2. Overview:</b> Summarize the main changes. For example, "the area became more residential" or "the industrial facilities were replaced by a park".</p>
      <p><b>3. Body Paragraphs:</b> Describe the changes in detail. Use location language (e.g., in the north, to the west of). You can group changes by area (e.g., northern part of the town) or by type of change (e.g., new infrastructure).</p>
    `,
    template: `
      <p><b>Introduction:</b> The two maps illustrate the main changes that took place in the town of... between... and...</p>
      <p><b>Overview:</b> Overall, the town underwent a significant transformation from a largely [adjective] area to a much more [adjective] one.</p>
      <p><b>Body 1:</b> One of the most noticeable changes was the construction of... in the north-east of the town. The former... was replaced by...</p>
      <p><b>Body 2:</b> In the southern part of the city, the... was demolished and a new... was built. Additionally, the... was extended to...</p>
    `,
    examples: `
      <p><b>Band 6.5 Example:</b> The maps show an island before and after it was developed for tourism. Before, there were only trees. After, many things were built, like a hotel, a restaurant, and a pier. A swimming area was also added on the beach.</p>
      <p><b>Band 7.5 Example:</b> The two maps illustrate the development of an island for tourism purposes. Overall, the island was transformed from an untouched natural state into a commercial tourist resort, with the addition of accommodation, recreational facilities, and infrastructure. The main developments are concentrated in the central and western parts of the island.</p>
      <p><b>Band 8.5+ Example:</b> The pair of maps delineates the profound topographical and infrastructural evolution of an island, charting its metamorphosis from a pristine, undeveloped state to a structured tourist destination. The overarching transformation is characterized by a comprehensive, purpose-built development, which introduced a host of amenities including accommodation, reception services, and leisure facilities. These additions were strategically located, fundamentally altering the island's landscape, particularly in its central and western sectors.</p>
    `,
  },
  {
    type: 'Multiple Graphs/Charts',
    image: multipleCharts,
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the information for both visuals. Mention the types of charts/graphs and what they show.</p>
      <p><b>2. Overview:</b> Identify the main trend or feature from each visual and, if possible, a key relationship between them.</p>
      <p><b>3. Body Paragraph 1:</b> Describe the key features of the first chart or graph.</p>
      <p><b>4. Body Paragraph 2:</b> Describe the key features of the second chart or graph, making direct comparisons to the first visual where relevant.</p>
    `,
    template: `
      <p><b>Introduction:</b> The bar chart illustrates... while the pie chart provides a breakdown of...</p>
      <p><b>Overview:</b> Overall, it is clear that... was the most significant trend in the first graph, and this is reflected in the pie chart where... accounted for the largest proportion.</p>
      <p><b>Body 1:</b> Focusing on the bar chart, the figures for... saw a dramatic increase over the period. Specifically, ...</p>
      <p><b>Body 2:</b> Turning to the pie chart, it is evident that... made up the majority, at...%. This directly correlates with the trend observed in...</p>
    `,
    examples: `
      <p><b>Band 6.5 Example:</b> The charts give information about a hotel in 2005 and 2010. The bar chart shows the percentage of guests from different continents. The pie chart shows how guests rated the hotel's service. More guests came from Europe in 2010. Customer satisfaction was also higher in 2010.</p>
      <p><b>Band 7.5 Example:</b> The bar chart compares the origin of hotel guests by continent for the years 2005 and 2010, while the pie chart indicates guest satisfaction levels for the same two years. Overall, there was a significant increase in the proportion of European guests, and this coincided with a marked improvement in customer satisfaction ratings. The percentage of guests from other continents decreased over the period.</p>
      <p><b>Band 8.5+Example:</b> The provided charts offer a comparative analysis of a hotel's clientele and service quality between 2005 and 2010. The bar chart delineates the geographical origins of guests, while the pie charts quantify their satisfaction levels. A holistic assessment reveals a clear correlation: a substantial influx of European visitors coincided with a dramatic enhancement in overall guest satisfaction. This suggests that the hotel's improvements successfully catered to its evolving demographic, leading to overwhelmingly positive feedback by 2010.</p>
    `,
  },
];

const task2Content = [
  {
    type: 'Opinion Essay (Agree/Disagree)',
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the question and clearly state your opinion (e.g., "This essay completely agrees/disagrees...").</p>
      <p><b>2. Body Paragraph 1:</b> Present your first reason to support your opinion. Provide an explanation and a specific example.</p>
      <p><b>3. Body Paragraph 2:</b> Present your second reason. Explain it and support it with a relevant example.</p>
      <p><b>4. Conclusion:</b> Summarize your main points and restate your opinion in different words.</p>
    `,
    template: `
      <p><b>Introduction:</b> It is often argued that... While there are arguments on both sides, I strongly believe that... This essay will discuss the reasons for my view.</p>
      <p><b>Body 1 (Reason 1):</b> One of the primary reasons for this is... For instance,...</p>
      <p><b>Body 2 (Reason 2):</b> Another significant factor is that... A clear example of this is...</p>
      <p><b>Conclusion:</b> In conclusion, for the reasons mentioned above, I am of the opinion that...</p>
    `,
     examples: `
      <p><b>Prompt:</b> Some people believe that technology has made people more sociable, while others think it has led to isolation. To what extent do you agree or disagree?</p>
      <p><b>Band 6.5 Example:</b> I think technology like smartphones has made people less social. People spend too much time on their phones instead of talking to each other. For example, in a cafe, you see friends looking at their phones and not talking. This is not good for society. In conclusion, technology is making us lonely.</p>
      <p><b>Band 7.5 Example:</b> While technology has undeniably connected us in unprecedented ways, I largely disagree with the notion that it has made people more sociable. This essay will argue that the quality of social interaction has diminished, leading to a sense of isolation despite increased connectivity. The primary reason for this is the substitution of face-to-face communication with superficial online interactions... For instance, social media platforms often encourage passive consumption of content rather than active engagement... In conclusion, despite the illusion of connectivity, technology has fundamentally altered our social behaviors in a way that fosters isolation rather than genuine sociability.</p>
      <p><b>Band 8.5+ Example:</b> It is a contentious assertion that modern technology has fostered greater sociability. This essay will unequivocally argue that, despite facilitating global connectivity, technology has paradoxically engendered a more isolated and less genuinely sociable populace. The primary contention is that digital interfaces have largely supplanted authentic, face-to-face human interaction with a more superficial and performative alternative. For example, the curated nature of social media profiles often promotes a culture of comparison and anxiety, rather than fostering empathetic connection... A second point is the erosion of conversational skills... In conclusion, the proliferation of technology, far from enhancing sociability, has created a paradigm of ersatz connection that masks a deeper societal isolation.</p>
    `,
  },
  {
    type: 'Discussion Essay (Discuss Both Views)',
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the question and state that you will discuss both sides of the issue.</p>
      <p><b>2. Body Paragraph 1:</b> Discuss the first viewpoint. Explain it and provide supporting details or examples.</p>
      <p><b>3. Body Paragraph 2:</b> Discuss the second viewpoint. Use a transition phrase (e.g., "On the other hand,"). Explain and support this view.</p>
      <p><b>4. Conclusion:</b> Briefly summarize both views and give your own opinion (if the prompt asks for it).</p>
    `,
    template: `
      <p><b>Introduction:</b> There is a growing debate surrounding the issue of... This essay will examine both sides of the argument.</p>
      <p><b>Body 1 (View 1):</b> On the one hand, there are those who argue that... The main reason for this is...</p>
      <p><b>Body 2 (View 2):</b> On the other hand, it is also contended that... This is largely because...</p>
      <p><b>Conclusion:</b> To conclude, while there are valid arguments for both..., my personal view is that...</p>
    `,
     examples: `
      <p><b>Prompt:</b> Some people believe that governments should spend more money on arts and culture, while others think this money should be prioritized for public services like healthcare and education. Discuss both views and give your own opinion.</p>
      <p><b>Band 6.5 Example:</b> Some people want more money for arts. They say it is important for a country's identity. For example, museums and theatres can attract tourists. Other people say money for hospitals and schools is more important because everyone needs them. I think health is more important than art, so the government should spend money on that first.</p>
      <p><b>Band 7.5 Example:</b> The allocation of public funds is a perennial source of debate, particularly concerning the arts versus essential public services. This essay will explore both perspectives before concluding with my own view. On the one hand, proponents of increased arts funding argue that it is a vital investment in a nation's cultural heritage and identity... Conversely, the argument for prioritizing services such as healthcare and education is compellingly pragmatic... In my opinion, while the arts are not a luxury, core services that ensure the well-being and development of the populace must be the primary focus of any government's budget.</p>
      <p><b>Band 8.5+ Example:</b> The debate over governmental budgetary allocation, specifically the contest between funding for the arts and for essential public services, is a complex one with valid arguments on both sides. This essay will critically analyze both viewpoints before articulating a concluding opinion. There is a cogent case to be made for robust investment in arts and culture, which are often seen as the lifeblood of a nation's identity and a driver of creative industries... On the other hand, a utilitarian perspective would contend that the primary duty of a state is to guarantee the fundamental welfare of its citizens, which is directly addressed through services like healthcare and education... In final analysis, while the intrinsic value of the arts is undeniable, I firmly believe that the foundational pillars of a functional society—health and education—must take precedence in any fiscal considerations.</p>
    `,
  },
  {
    type: 'Advantages and Disadvantages Essay',
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the topic and state that the essay will discuss the advantages and disadvantages of the issue.</p>
      <p><b>2. Body Paragraph 1 (Advantages):</b> Discuss two advantages. Explain each one clearly.</p>
      <p><b>3. Body Paragraph 2 (Disadvantages):</b> Discuss two disadvantages. Use a transition phrase like "However, there are also drawbacks."</p>
      <p><b>4. Conclusion:</b> Summarize the main pros and cons. Give your opinion on whether the advantages outweigh the disadvantages.</p>
    `,
    template: `
      <p><b>Introduction:</b> In recent times, the trend of... has become increasingly common. This essay will explore the primary advantages and disadvantages of this development.</p>
      <p><b>Body 1 (Advantages):</b> The principal advantage of... is that... Furthermore, it can also lead to...</p>
      <p><b>Body 2 (Disadvantages):</b> Despite these benefits, there are also significant drawbacks. The most serious issue is that... Another disadvantage is...</p>
      <p><b>Conclusion:</b> In conclusion, although... has the benefits of... and..., these are outweighed by the negatives, such as... Therefore, I believe the disadvantages are more significant.</p>
    `,
    examples: `
        <p><b>Prompt:</b> In many countries, people are choosing to live in cities rather than in rural areas. What are the advantages and disadvantages of this trend?</p>
        <p><b>Band 6.5 Example:</b> Living in a city has good and bad points. A big advantage is more jobs. For example, there are many companies in cities. However, a disadvantage is that cities are very expensive. Houses are costly and it is hard to live. Overall, I think there are more advantages.</p>
        <p><b>Band 7.5 Example:</b> The global trend of urbanization has accelerated in recent decades, bringing with it a host of benefits and drawbacks. This essay will analyze both the advantages and disadvantages of this societal shift. The primary advantage of city living is the abundance of economic and educational opportunities... However, this trend is not without its downsides, most notably the high cost of living and a potential decline in the quality of life... In conclusion, while urban life offers unparalleled opportunities for career and personal development, these advantages are often offset by significant financial pressures and environmental challenges.</p>
        <p><b>Band 8.5+ Example:</b> The inexorable demographic shift towards urban centers is a defining feature of the contemporary era, presenting a complex tapestry of opportunities and challenges. This essay will critically evaluate the principal advantages and disadvantages of this widespread urbanization. On one hand, cities are undeniable engines of economic growth and innovation, offering a density of opportunities simply unavailable in rural locales... Conversely, the concentration of population in urban areas engenders significant problems, chief among them being exorbitant living costs and immense strain on public infrastructure... In conclusion, the magnetic pull of cities is rooted in tangible economic and social benefits, yet these are counterbalanced by severe drawbacks that can compromise well-being and sustainability. The question of whether the pros outweigh the cons remains deeply subjective and context-dependent.</p>
      `,
  },
  {
    type: 'Problem and Solution Essay',
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the topic and state that the essay will first discuss the problems and then propose solutions.</p>
      <p><b>2. Body Paragraph 1 (Problems):</b> Outline the main problems associated with the issue. Explain each problem clearly.</p>
      <p><b>3. Body Paragraph 2 (Solutions):</b> Propose viable solutions for the problems mentioned. Explain how each solution would work.</p>
      <p><b>4. Conclusion:</b> Summarize the problems and solutions and give a final thought.</p>
    `,
    template: `
      <p><b>Introduction:</b> The issue of... has become a major concern in recent years. This essay will first analyze the primary problems and then suggest some practical solutions.</p>
      <p><b>Body 1 (Problems):</b> One of the most significant problems is... Another major issue is...</p>_
      <p><b>Body 2 (Solutions):</b> To address these problems, several measures can be taken. Firstly, ... Secondly, a more effective approach would be...</p>
      <p><b>Conclusion:</b> In summary, the challenges of... are significant, but they can be tackled with solutions such as... It is vital that action is taken to mitigate these issues.</p>
    `,
    examples: `
        <p><b>Prompt:</b> In many parts of the world, there is an increasing problem with obesity. What are the causes of this problem, and what measures could be taken to solve it?</p>
        <p><b>Band 6.5 Example:</b> Obesity is a big problem because people eat too much fast food and do not exercise. Fast food is cheap and easy to get. A solution is for governments to make fast food more expensive with taxes. They should also build more parks so people can exercise.</p>
        <p><b>Band 7.5 Example:</b> The rising prevalence of obesity has become a major public health crisis globally. This essay will examine the root causes of this issue and propose some viable solutions. The primary drivers of the obesity epidemic are twofold: a shift towards sedentary lifestyles and the widespread availability of high-calorie, processed foods... To combat this, a multi-pronged approach is necessary. Firstly, governments could implement fiscal policies, such as a 'sugar tax', to disincentivize the consumption of unhealthy products... Secondly, promoting physical education in schools and creating safe urban spaces for recreation are crucial...</p>
        <p><b>Band 8.5+ Example:</b> The escalating epidemic of obesity represents one of the most significant public health challenges of the 21st century. This essay will dissect the primary etiological factors contributing to this trend and subsequently propose a series of remedial measures. Fundamentally, the problem stems from a societal misalignment between our evolutionary biology and the modern environment, characterized by energy-dense, nutrient-poor diets and profoundly sedentary existence... A comprehensive strategy to redress this issue must be multi-faceted. At the governmental level, legislative action, such as stringent regulations on food advertising to children and subsidies for healthier food options, is imperative... Furthermore, educational initiatives aimed at improving nutritional literacy are essential...</p>
      `,
  },
  {
    type: 'Direct Question (or Two-Part) Essay',
    strategy: `
      <p><b>1. Introduction:</b> Paraphrase the topic and state that the essay will answer both questions posed in the prompt.</p>
      <p><b>2. Body Paragraph 1:</b> Answer the first question. Provide a clear main point, explanation, and example.</p>
      <p><b>3. Body Paragraph 2:</b> Answer the second question. Provide a clear main point, explanation, and example.</p>
      <p><b>4. Conclusion:</b> Briefly summarize your answer to both questions.</p>
    `,
    template: `
      <p><b>Introduction:</b> The topic of... raises several important questions. This essay will address two key aspects: firstly, the reasons behind this trend, and secondly, its effects on society.</p>
      <p><b>Body 1 (Answer to Question 1):</b> Regarding the first question, there are several reasons why... is occurring. The primary cause is... For example,...</p>
      <p><b>Body 2 (Answer to Question 2):</b> Turning to the second part of the question, the effects of this on... have been profound. One significant impact is... To illustrate,...</p>
      <p><b>Conclusion:</b> In conclusion, the rise of... is due to... and its main effect is... It is clear that this is a complex issue with multiple facets.</p>
    `,
     examples: `
        <p><b>Prompt:</b> Nowadays, many people choose to be self-employed, rather than to work for a company or organization. Why might this be the case? What are the disadvantages of being self-employed?</p>
        <p><b>Band 6.5 Example:</b> Many people want to be their own boss. They like the freedom to choose their working hours. For example, a freelance writer can work at night. However, a big disadvantage is that income is not stable. Some months you have no work and no money.</p>
        <p><b>Band 7.5 Example:</b> The modern workforce is witnessing a significant shift towards self-employment over traditional organizational roles. This essay will explore the reasons for this trend and then examine its potential drawbacks. The primary motivation for choosing self-employment is the pursuit of autonomy and flexibility... Turning to the disadvantages, the most significant is a lack of financial security. Unlike a salaried employee, a self-employed individual's income can be highly erratic...</p>
        <p><b>Band 8.5+ Example:</b> A discernible trend in contemporary labor markets is the growing preference for self-employment over conventional corporate careers. This essay will first elucidate the underlying motivations for this phenomenon and subsequently analyze its inherent disadvantages. The principal driver behind the move towards entrepreneurial vocations is the profound desire for professional autonomy and a flexible work-life integration... However, this independence is not without its perils. The most formidable disadvantage is the inherent financial precarity. The absence of a stable, guaranteed salary exposes individuals to market volatility and inconsistent cash flow, which can be a source of considerable stress...</p>
      `,
  },
];


const SectionContent = ({ title, htmlContent }: { title: string; htmlContent: string }) => (
  <div>
    <h4 className="font-bold text-md mb-2">{title}</h4>
    <div
      className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground space-y-4"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  </div>
);

export function IELTSWritingCourse() {
  return (
    <Card className="animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle>Writing Course Materials</CardTitle>
        <CardDescription>
          Browse through the tabs to find strategies, templates, and band-specific examples for Task 1 and Task 2.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="task1">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="task1">Task 1: Report Writing</TabsTrigger>
            <TabsTrigger value="task2">Task 2: Essay Writing</TabsTrigger>
          </TabsList>
          <TabsContent value="task1" className="mt-4">
            <Accordion type="single" collapsible className="w-full">
              {task1Content.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg font-semibold">{item.type}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-6 p-2">
                      {item.image && (
                         <div className="relative aspect-video w-full overflow-hidden rounded-md border">
                          <Image
                            src={item.image.src}
                            alt={item.type}
                            data-ai-hint={item.image.aiHint}
                            fill
                            className="object-contain"
                          />
                        </div>
                      )}
                      <SectionContent title="Strategy:" htmlContent={item.strategy} />
                      <SectionContent title="Template:" htmlContent={item.template} />
                       <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="examples">
                          <AccordionTrigger className="text-md font-semibold">View Band-Specific Examples</AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-4 p-2">
                               <SectionContent title="Band-Specific Examples:" htmlContent={item.examples} />
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>
          <TabsContent value="task2" className="mt-4">
            <Accordion type="single" collapsible className="w-full">
              {task2Content.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg font-semibold">{item.type}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-6 p-2">
                      <SectionContent title="Strategy:" htmlContent={item.strategy} />
                      <SectionContent title="Template:" htmlContent={item.template} />
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="examples">
                          <AccordionTrigger className="text-md font-semibold">View Band-Specific Examples</AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-4 p-2">
                               <SectionContent title="Band-Specific Examples:" htmlContent={item.examples} />
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

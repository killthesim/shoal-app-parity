import React, { useState, useEffect, useMemo } from 'react'
import { neon } from '@neondatabase/serverless';
import DropdownMenu from '../DropdownMenu';

import Loader from '../Loader';


export default function Events({ searchQuery, setSearchQuery }) {


  //filters

  const [showFiltersIndex, setShowFiltersIndex] = useState()



  //Filter platfrom
  const [filters, setFilters] = useState(["TGE", "ICO", "Presale", "Public Sale", "Airdrop", "Incentive Program", "Initial Exchange Listing"])
  const [filtersSelected, setFiltersSelected] = useState([])



  const [eventsTab, setEventsTab] = useState(1)




  const [events, setEvents] = useState()
  const [selectedEvent, setSelectedEvents] = useState()



  const [globalEvents, setGlobalEvents] = useState()
  const [selectedGlobalEvent, setSelectedGlobalEvents] = useState()
  const [selectedGlobalEventTimeline, setSelectedGlobalEventsTimeline] = useState()



  const [streamEvents, setStreamEvents] = useState()
  const [selectedStreamEvents, setSelectedStreamEvents] = useState()


  const sql = neon('postgresql://neondb_owner:npg_C6bMEn3DHuic@ep-rough-shape-adnz7edn-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require');

  const groupByOrganization = (data) => {
    return data.reduce((acc, item) => {
      const key = item.organization_label;
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {});
  };

  function flattenPosts(data) {
    return data.flatMap(item =>
      item.posts.map(post => ({
        ...post,
        token_label: item.token_label,
        subevent_label: item.subevent_label,
        organization_label: item.organization_label,
        subevent_type: item.subevent_type,
        is_important: item.is_important,
        cover_image: item.cover_image
      }))
    );
  }



  useEffect(() => {
    const fetchEvents = async () => {
      try {

        const eventsResult = await sql`SELECT
    s.id AS subevent_id,
      s.subevent_type AS subevent_type,
    s.label AS subevent_label,
    s.post_id AS post_id,
    s.is_important as is_important,
    t.id AS token_id,
    t.label AS token_label,

    (
        SELECT json_agg(p)
        FROM postsv2 p
        WHERE p.tweet_id::text = ANY(s.post_id)
    ) AS posts,

    o.id AS organization_id,
    o.label AS organization_label,
    o.cover_image as cover_image

FROM nodesv2 s

-- subevent → event
JOIN relationshipsv2 r_event
  ON r_event.source_id = s.id
  AND r_event.relationship_type = 'event_of'

JOIN nodesv2 e
  ON e.id = r_event.target_id
  AND e.type = 'event'

-- token participates_in event
JOIN relationshipsv2 r_participates
  ON r_participates.target_id = e.id
  AND r_participates.relationship_type = 'participates_in'

JOIN nodesv2 t
  ON t.id = r_participates.source_id
  AND t.type = 'token'

-- organization owns token
JOIN relationshipsv2 r_org
  ON r_org.target_id = t.id
  AND r_org.relationship_type = 'owns'

JOIN nodesv2 o
  ON o.id = r_org.source_id
  AND o.type = 'organization'

WHERE s.type = 'subevent'

ORDER BY s.id, t.id, o.id;`

        console.log('events', eventsResult)
        setEvents(eventsResult)



        setStreamEvents((flattenPosts(eventsResult)))
        console.log('stream', (flattenPosts(eventsResult)))



        console.log('globalEvents', groupByOrganization(eventsResult))
        setGlobalEvents(groupByOrganization(eventsResult))






      } catch (err) {
        console.error('Error fetching posts:', err);
      }
    };

    fetchEvents();
  }, []);


  useEffect(() => {
    setSelectedEvents();
    setSelectedGlobalEvents();
    setSelectedStreamEvents();
  }, [eventsTab])


  const filteredEvents = useMemo(() => {
    // Reset selection whenever filter/search changes
    setSelectedEvents(undefined);

    if (!events) return [];

    // Normalize search
    const q = searchQuery?.toLowerCase().trim() || "";

    return events.filter(event => {
      const subeventLabel = event.subevent_label?.toLowerCase() || "";
      const orgLabel = event.organization_label?.toLowerCase() || "";
      const tokenLabel = event.token_label?.toLowerCase() || "";

      // 1️⃣ Filter categories
      const matchesFilter =
        filtersSelected.length === 0 ||
        filtersSelected.some(filter =>
          subeventLabel.includes(filter.toLowerCase())
        );

      // 2️⃣ Search query matches any field
      const matchesSearch =
        q.length === 0 ||
        subeventLabel.includes(q) ||
        orgLabel.includes(q) ||
        tokenLabel.includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [events, filtersSelected, searchQuery]);


const filteredStreamEvents = useMemo(() => {
  if (!streamEvents) return [];

  const q = searchQuery?.toLowerCase().trim() || "";

  return streamEvents.filter(event => {
     const subeventLabel = event.subevent_label?.toLowerCase() || "";
    const type = event.subevent_type?.toLowerCase() || "";
    const orgLabel = event.organization_label?.toLowerCase() || "";
    const tokenLabel = event.token_label?.toLowerCase() || "";

    // 1️⃣ Category filter
    const matchesFilter =
      filtersSelected.length === 0 ||
      filtersSelected.some(filter =>
        type.includes(filter.toLowerCase())
      );

    // 2️⃣ Search query: match against type + org + token
    const matchesSearch =
      q.length === 0 ||
      type.includes(q) ||
      orgLabel.includes(q) ||
      tokenLabel.includes(q) || subeventLabel.includes(q)

    return matchesFilter && matchesSearch;
  });
}, [streamEvents, filtersSelected, searchQuery]);


  const filteredGlobalEvents = useMemo(() => {
    setSelectedGlobalEvents(undefined);
    setSelectedGlobalEventsTimeline(undefined);

    if (!globalEvents) return {};

    const lowerFilters = filtersSelected.map(f => f.toLowerCase());
    const q = searchQuery?.toLowerCase().trim() || "";

    const result = {};

    for (const [key, events] of Object.entries(globalEvents)) {
      result[key] = events.filter(event => {
        const subeventLabel = event.subevent_label?.toLowerCase() || "";
        const orgLabel = event.organization_label?.toLowerCase() || "";
        const tokenLabel = event.token_label?.toLowerCase() || "";

        // 1️⃣ Category filters
        const matchesFilter =
          lowerFilters.length === 0 ||
          lowerFilters.some(filter =>
            subeventLabel.includes(filter)
          );

        // 2️⃣ Search query
        const matchesSearch =
          q.length === 0 ||
          subeventLabel.includes(q) ||
          orgLabel.includes(q) ||
          tokenLabel.includes(q);

        return matchesFilter && matchesSearch;
      });
    }

    return result;
  }, [globalEvents, filtersSelected, searchQuery]);



  useEffect(() => {
    console.log(selectedGlobalEvent)
  }, [selectedGlobalEvent])


  return (
    <div className='eventsPage'>
      <div className='eventsTabsWrapper'>
        <div className='eventsTabs'>
          <div onClick={() => setEventsTab(1)} className={eventsTab === 1 ? 'eventsTabItem eventsTabItemSelected' : 'eventsTabItem'}>
            Events
          </div>
          <div onClick={() => setEventsTab(2)} className={eventsTab === 2 ? 'eventsTabItem eventsTabItemSelected' : 'eventsTabItem'}>
            Stream
          </div>
          <div onClick={() => setEventsTab(3)} className={eventsTab === 3 ? 'eventsTabItem eventsTabItemSelected' : 'eventsTabItem'}>
            Global
          </div>
        </div>
      </div>

      <div className='eventsFiltersWrapper'>
        <input value={searchQuery} onChange={(e) => setSearchQuery(e.currentTarget.value)} type='text' className='searchField' placeholder='Search protocol...' />

        <DropdownMenu index={2} showFiltersIndex={showFiltersIndex} setShowFiltersIndex={setShowFiltersIndex} title={'All Events'} dropdownItems={filters} dropdownItemsSelected={filtersSelected} setDropdownItemsSelected={setFiltersSelected} />

        <div onClick={() => {setSearchQuery(''); setFiltersSelected([])}} className='resetFilters'>Reset all</div>

      </div>

      {
        eventsTab === 1 ?
          <div className='eventsTable'>
            <div className='eventsTableHeader'>
              {filteredEvents?.length} Event updates
            </div>
            <div className={selectedEvent ? 'eventsTableContent' : 'eventsTableContent eventsTableContentWide'}>



              {filteredEvents?.map((eventItem, index) => (
                <div onClick={() => setSelectedEvents(eventItem)} className={eventItem?.subevent_id === selectedEvent?.subevent_id ? 'eventItem eventItemSelected' : 'eventItem'}>
                  <div className='eventItemHeader'>
                    <div style={{
                      backgroundImage: `url(${eventItem?.cover_image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }} className='eventItemHeaderIcon'>

                    </div>

                    <div className='eventItemHeaderTitle'>
                      {eventItem.organization_label ? eventItem.organization_label : eventItem.subevent_label.replace('$EMPTY', '')}
                    </div>
                    <div className='eventItemHeaderEvent'>
                      {eventItem.subevent_type}
                    </div>

                    <div className='eventItemHeaderAmount'>
                      Evidence: {eventItem.posts.length}
                    </div>
                  </div>
                  <div className='eventItemBody'>
                    <div className='eventItemBodySubevent'>
                      {eventItem.subevent_label.replace('$EMPTY', '')}
                    </div>
                    <div className='eventItemBodyText'>
                     <span>Update:</span> {eventItem.posts[0].text}
                    </div>
                  </div>
                  <div className='eventItemInfo'>
                    <div className='eventItemInfoDate'>

                      {((t => {
                        const diff = Math.floor((Date.now() - new Date(t).getTime()) / 60000);
                        return diff < 60
                          ? `${diff} minute${diff !== 1 ? 's' : ''} ago`
                          : diff < 1440
                            ? `${Math.floor(diff / 60)} hour${Math.floor(diff / 60) !== 1 ? 's' : ''} ago`
                            : new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      })(eventItem.posts[0].date))}
                    </div>
                    <div className='eventItemInfoDot'>

                    </div>
                    <a href={eventItem.posts[0].tweet_url} target='_blank' className='eventItemInfoAuthor'>
                      @{eventItem.posts[0].handle}
                    </a>
                  </div>
                </div>
              ))}

            </div>
            <div className={selectedEvent ? 'eventsTableSelected eventsTableSelectedWide' : 'eventsTableSelected'}>
              <div className='eventsTableSelectedTitle'>
                {selectedEvent?.subevent_label.replace('$EMPTY', '')}

                <div onClick={() => setSelectedEvents()} className='eventItemHeaderAmount eventItemHeaderAmountClose'>
                  Close
                </div>
              </div>
              <div className='eventsTableSelectedAmount'>
                Posts in thread: {selectedEvent?.posts?.length}
              </div>

              <div className='eventsTableSelectedPosts'>
                {selectedEvent?.posts.map((postItem, index) => (
                  <div className='eventsTableSelectedPostItem'>


                    <div className='eventsTableSelectedPostItemInfo'>

                      <div className='eventsTableSelectedPostItemMarkers'>
                        {
                          index < selectedEvent?.posts.length - 1 ? <div className='eventsTableSelectedPostItemMarkersLine'>

                          </div> : null
                        }
                        <div className='eventsTableSelectedPostItemMarkersDot'>

                        </div>

                      </div>


                      <div className='eventsTableSelectedPostItemTitle'>
                        <div className='eventsTableSelectedPostItemTitleAuthor'>
                          @{postItem.handle}
                        </div>
                        <div className='eventsTableSelectedPostItemTitleDate'>
                          {((t => {
                        const diff = Math.floor((Date.now() - new Date(t).getTime()) / 60000);
                        return diff < 60
                          ? `${diff} minute${diff !== 1 ? 's' : ''} ago`
                          : diff < 1440
                            ? `${Math.floor(diff / 60)} hour${Math.floor(diff / 60) !== 1 ? 's' : ''} ago`
                            : new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      })(postItem.date))}
                        </div>
                      </div>

                      <div className='eventsTableSelectedPostItemText'>
                        {postItem.text}
                      </div>

                      <a target='_blank' href={postItem.tweet_url} className='eventsTableSelectedPostItemLink'><svg fill='#acacac' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M451.5 160C434.9 160 418.8 164.5 404.7 172.7C388.9 156.7 370.5 143.3 350.2 133.2C378.4 109.2 414.3 96 451.5 96C537.9 96 608 166 608 252.5C608 294 591.5 333.8 562.2 363.1L491.1 434.2C461.8 463.5 422 480 380.5 480C294.1 480 224 410 224 323.5C224 322 224 320.5 224.1 319C224.6 301.3 239.3 287.4 257 287.9C274.7 288.4 288.6 303.1 288.1 320.8C288.1 321.7 288.1 322.6 288.1 323.4C288.1 374.5 329.5 415.9 380.6 415.9C405.1 415.9 428.6 406.2 446 388.8L517.1 317.7C534.4 300.4 544.2 276.8 544.2 252.3C544.2 201.2 502.8 159.8 451.7 159.8zM307.2 237.3C305.3 236.5 303.4 235.4 301.7 234.2C289.1 227.7 274.7 224 259.6 224C235.1 224 211.6 233.7 194.2 251.1L123.1 322.2C105.8 339.5 96 363.1 96 387.6C96 438.7 137.4 480.1 188.5 480.1C205 480.1 221.1 475.7 235.2 467.5C251 483.5 269.4 496.9 289.8 507C261.6 530.9 225.8 544.2 188.5 544.2C102.1 544.2 32 474.2 32 387.7C32 346.2 48.5 306.4 77.8 277.1L148.9 206C178.2 176.7 218 160.2 259.5 160.2C346.1 160.2 416 230.8 416 317.1C416 318.4 416 319.7 416 321C415.6 338.7 400.9 352.6 383.2 352.2C365.5 351.8 351.6 337.1 352 319.4C352 318.6 352 317.9 352 317.1C352 283.4 334 253.8 307.2 237.5z" /></svg>Open Link</a>



                    </div>

                  </div>
                ))}

              </div>
            </div>
          </div>
          :
          null
      }




      {
        eventsTab === 2 ?
          <div className='eventsTable'>
            <div className='eventsTableHeader'>
              {filteredStreamEvents?.length} Posts <span>· Live</span>
            </div>
            <div className='eventsTableContent eventsTableContentWide'>
              {filteredStreamEvents?.map((eventItem, index) => (
                <div className='eventItem eventItemStream'>
                  <div className='eventItemHeader'>
                    <div style={{
                      backgroundImage: `url(${eventItem?.cover_image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }} className='eventItemHeaderIcon'>

                    </div>

                    <div className='eventItemHeaderTitle'>
                      {eventItem.organization_label ? eventItem.organization_label : eventItem.subevent_label.replace('$EMPTY', '')}
                    </div>
                    <div key={index} className='eventItemHeaderEvent'>
                      {eventItem.subevent_type}
                    </div>
                    
                      {eventItem.is_important ? 
                       <div className='eventItemHeaderEvent eventItemHeaderEventRed'>
                        Important
                        </div>:null}
                    





                  </div>
                  <div className='eventItemBody'>
                    <div className='eventItemBodySubevent'>
                      {eventItem.subevent_label.replace('$EMPTY', '')}
                    </div>
                    <div className='eventItemBodyText eventItemBodyTextFull'>
                     <span>Update:</span> {eventItem.text}
                    </div>
                  </div>
                  <div className='eventItemInfo'>
                    <div className='eventItemInfoDate'>
                     {((t => {
                        const diff = Math.floor((Date.now() - new Date(t).getTime()) / 60000);
                        return diff < 60
                          ? `${diff} minute${diff !== 1 ? 's' : ''} ago`
                          : diff < 1440
                            ? `${Math.floor(diff / 60)} hour${Math.floor(diff / 60) !== 1 ? 's' : ''} ago`
                            : new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      })(eventItem.date))}
                    </div>
                     <div className='eventItemInfoDot'>
                      
                    </div>
                    <a href={eventItem.tweet_url} target='_blank' className='eventItemInfoAuthor'>
                      @{eventItem.handle}
                    </a>

                    <div className='eventItemInfoSource'>
                      <svg fill='#acacac' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z" /></svg>Twitter
                    </div>
                  </div>
                </div>
              ))}

            </div>

          </div>
          :
          null
      }



      {
        eventsTab === 3 ?
          <div className='eventsTable'>
            <div className='eventsTableHeader'>
              Organizations
            </div>
            <div className={selectedGlobalEvent ? 'eventsTableContent' : 'eventsTableContent eventsTableContentWide'}>
              {Object.entries(filteredGlobalEvents).map(([org, items]) => (

                org !== 'null' && items.length > 0 ?

                  <div onClick={() => {setSelectedGlobalEvents({ org, items }); console.log({ org, items })}} className={selectedGlobalEvent?.org === org ? 'eventItem eventItemSelected' : 'eventItem'}>
                    <div className='eventItemHeader'>
                      <div style={{
                        backgroundImage: `url(${items[0].cover_image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }} className='eventItemHeaderIcon'>

                      </div>

                      <div className='eventItemHeaderTitle'>
                        {org}
                      </div>
                      <div className='eventItemHeaderEvent'>
                        Token Launch
                      </div>

                      <div className='eventItemHeaderAmount'>
                        Topics: {items.length}
                      </div>
                    </div>
                    <div className='eventItemBody'>
                      <div className='eventItemBodySubevent'>
                        {items[0]?.subevent_label.replace('$EMPTY', '')}
                      </div>
                      <div className='eventItemBodyText'>
                        <span>Update:</span> {items[0]?.posts[0].text}
                      </div>
                    </div>
                    <div className='eventItemInfo'>
                      <div className='eventItemInfoDate'>
                       {((t => {
                        const diff = Math.floor((Date.now() - new Date(t).getTime()) / 60000);
                        return diff < 60
                          ? `${diff} minute${diff !== 1 ? 's' : ''} ago`
                          : diff < 1440
                            ? `${Math.floor(diff / 60)} hour${Math.floor(diff / 60) !== 1 ? 's' : ''} ago`
                            : new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      })(items[0].posts[0].date))}
                      </div>
                       <div className='eventItemInfoDot'>
                      
                    </div>
                      <a href={items[0]?.posts[0].tweet_url} target='_blank' className='eventItemInfoAuthor'>
                        @{items[0]?.posts[0].handle}
                      </a>
                    </div>
                  </div>

                  :
                  null

              ))}

            </div>
            <div className={selectedGlobalEvent ? 'eventsTableSelected eventsTableSelectedWide globalEventsTableSelected' : 'globalEventsTableSelected eventsTableSelected'}>

              <div className='globalEventsTableSelectedHeader'>
                <div className='eventItemHeader'>
                  <div style={{
                    backgroundImage: `url(${selectedGlobalEvent?.items[0]?.cover_image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }} className='eventItemHeaderIcon'>

                  </div>

                  <div className='eventItemHeaderTitle'>
                    {selectedGlobalEvent?.org}
                  </div>
                  <div className='eventItemHeaderEvent eventItemHeaderEventWhite'>
                    Token Launch
                  </div>

                  <div onClick={() => setSelectedGlobalEvents()} className='eventItemHeaderAmount eventItemHeaderAmountClose'>
                    Close
                  </div>
                </div>
              </div>


              <div className='globalEventsTableSelectedSubevents'>
                {selectedGlobalEvent?.items.map((subevent, index) => (
                  <div className='globalEventsTableSelectedSubevent'>

                    <div className='globalEventsTableSelectedSubeventTitle'>
                      {subevent.subevent_label.replace('$EMPTY', '')}
                    </div>

                    <div className='eventItemHeaderEvent'>
                      {subevent.subevent_type}
                    </div>


                    <div className='globalEventItemInfo'>
                      <div className='eventItemInfoDate'>
                      {((t => {
                        const diff = Math.floor((Date.now() - new Date(t).getTime()) / 60000);
                        return diff < 60
                          ? `${diff} minute${diff !== 1 ? 's' : ''} ago`
                          : diff < 1440
                            ? `${Math.floor(diff / 60)} hour${Math.floor(diff / 60) !== 1 ? 's' : ''} ago`
                            : new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      })(subevent.posts[0].date))}
                      </div>
                       <div className='eventItemInfoDot'>
                      
                    </div>
                      <a href={subevent.posts[0].tweet_url} target='_blank' className='eventItemInfoAuthor'>
                        @{subevent.posts[0].handle}
                      </a>
                    </div>

                    <div className='eventsTableSelectedPostItemText'>
                      {subevent.posts[0].text}
                    </div>





                    <div className={selectedGlobalEventTimeline === subevent.posts ? 'globalEventSelectedTimeline globalEventSelectedTimelineOpened' : 'globalEventSelectedTimeline'}>
                      {subevent.posts.map((postItem, index) => (
                        index > 0 ?
                          <div className='eventsTableSelectedPostItem'>


                            <div className='eventsTableSelectedPostItemInfo'>

                              <div className='eventsTableSelectedPostItemMarkers'>
                                {
                                  index < subevent.posts.length - 1 ? <div className='eventsTableSelectedPostItemMarkersLine'>

                                  </div> : null
                                }
                                <div className='eventsTableSelectedPostItemMarkersDot'>

                                </div>

                              </div>


                              <div className='eventsTableSelectedPostItemTitle'>
                                <div className='eventsTableSelectedPostItemTitleAuthor'>
                                  @{postItem.handle}
                                </div>
                                <div className='eventsTableSelectedPostItemTitleDate'>
                                 {((t => {
                        const diff = Math.floor((Date.now() - new Date(t).getTime()) / 60000);
                        return diff < 60
                          ? `${diff} minute${diff !== 1 ? 's' : ''} ago`
                          : diff < 1440
                            ? `${Math.floor(diff / 60)} hour${Math.floor(diff / 60) !== 1 ? 's' : ''} ago`
                            : new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                      })(postItem.date))}
                                </div>
                              </div>

                              <div className='eventsTableSelectedPostItemText'>
                                {postItem.text}
                              </div>

                              <a target='_blank' href={postItem.tweet_url} className='eventsTableSelectedPostItemLink'><svg fill='#acacac' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M451.5 160C434.9 160 418.8 164.5 404.7 172.7C388.9 156.7 370.5 143.3 350.2 133.2C378.4 109.2 414.3 96 451.5 96C537.9 96 608 166 608 252.5C608 294 591.5 333.8 562.2 363.1L491.1 434.2C461.8 463.5 422 480 380.5 480C294.1 480 224 410 224 323.5C224 322 224 320.5 224.1 319C224.6 301.3 239.3 287.4 257 287.9C274.7 288.4 288.6 303.1 288.1 320.8C288.1 321.7 288.1 322.6 288.1 323.4C288.1 374.5 329.5 415.9 380.6 415.9C405.1 415.9 428.6 406.2 446 388.8L517.1 317.7C534.4 300.4 544.2 276.8 544.2 252.3C544.2 201.2 502.8 159.8 451.7 159.8zM307.2 237.3C305.3 236.5 303.4 235.4 301.7 234.2C289.1 227.7 274.7 224 259.6 224C235.1 224 211.6 233.7 194.2 251.1L123.1 322.2C105.8 339.5 96 363.1 96 387.6C96 438.7 137.4 480.1 188.5 480.1C205 480.1 221.1 475.7 235.2 467.5C251 483.5 269.4 496.9 289.8 507C261.6 530.9 225.8 544.2 188.5 544.2C102.1 544.2 32 474.2 32 387.7C32 346.2 48.5 306.4 77.8 277.1L148.9 206C178.2 176.7 218 160.2 259.5 160.2C346.1 160.2 416 230.8 416 317.1C416 318.4 416 319.7 416 321C415.6 338.7 400.9 352.6 383.2 352.2C365.5 351.8 351.6 337.1 352 319.4C352 318.6 352 317.9 352 317.1C352 283.4 334 253.8 307.2 237.5z" /></svg>Open Link</a>



                            </div>

                          </div>
                          :
                          null
                      ))}
                    </div>


                    {subevent.posts.length > 1 ?
                      <div className='globalEventSelectedButtons'>

                        {selectedGlobalEventTimeline === subevent.posts ?
                          <div onClick={() => setSelectedGlobalEventsTimeline()} className='globalEventSelectedButton'>
                            <svg fill='#acacac' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 112C434.9 112 528 205.1 528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112zM320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM231 231C221.6 240.4 221.6 255.6 231 264.9L286 319.9L231 374.9C221.6 384.3 221.6 399.5 231 408.8C240.4 418.1 255.6 418.2 264.9 408.8L319.9 353.8L374.9 408.8C384.3 418.2 399.5 418.2 408.8 408.8C418.1 399.4 418.2 384.2 408.8 374.9L353.8 319.9L408.8 264.9C418.2 255.5 418.2 240.3 408.8 231C399.4 221.7 384.2 221.6 374.9 231L319.9 286L264.9 231C255.5 221.6 240.3 221.6 231 231z" /></svg>Close Full Timeline
                          </div>
                          :
                          <div onClick={() => setSelectedGlobalEventsTimeline(subevent.posts)} className='globalEventSelectedButton'>
                            <svg fill='#acacac' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path d="M320 128C426 128 512 214 512 320C512 426 426 512 320 512C254.8 512 197.1 479.5 162.4 429.7C152.3 415.2 132.3 411.7 117.8 421.8C103.3 431.9 99.8 451.9 109.9 466.4C156.1 532.6 233 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C234.3 64 158.5 106.1 112 170.7L112 144C112 126.3 97.7 112 80 112C62.3 112 48 126.3 48 144L48 256C48 273.7 62.3 288 80 288L104.6 288C105.1 288 105.6 288 106.1 288L192.1 288C209.8 288 224.1 273.7 224.1 256C224.1 238.3 209.8 224 192.1 224L153.8 224C186.9 166.6 249 128 320 128zM344 216C344 202.7 333.3 192 320 192C306.7 192 296 202.7 296 216L296 320C296 326.4 298.5 332.5 303 337L375 409C384.4 418.4 399.6 418.4 408.9 409C418.2 399.6 418.3 384.4 408.9 375.1L343.9 310.1L343.9 216z" /></svg>Open Full Timeline
                          </div>
                        }


                      </div>
                      :
                      null}


                  </div>
                ))}

              </div>





            </div>
          </div>
          :
          null
      }
    </div>
  )
}

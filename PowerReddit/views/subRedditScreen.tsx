import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import GroupList from '../components/GroupList';

const SubRedditScreen = () => {
  const [groups, setGroups] = useState([]);
  const token = 'eyJhbGciOiJSUzI1NiIsImtpZCI6IlNIQTI1NjpzS3dsMnlsV0VtMjVmcXhwTU40cWY4MXE2OWFFdWFyMnpLMUdhVGxjdWNZIiwidHlwIjoiSldUIn0.eyJzdWIiOiJ1c2VyIiwiZXhwIjoxNjk1MTQxOTQyLjQ1NDc4OCwiaWF0IjoxNjk1MDU1NTQyLjQ1NDc4OCwianRpIjoiNE51Y0ZyWjM0c2RTNUNLal83YzJ4eDZxYmZLeW5nIiwiY2lkIjoiRzlFMzhocHlaS1FOay1jQnI5NS1KdyIsImxpZCI6InQyX2podDRzNnB1MiIsImFpZCI6InQyX2podDRzNnB1MiIsImxjYSI6MTY5NDQzODI2NjM5Niwic2NwIjoiZUp5S1Z0SlNpZ1VFQUFEX193TnpBU2MiLCJmbG8iOjl9.fTbDqbQgNVbHTRXapliauXLEdgtLwNtEtAGrj-q6mZ_AmTnXcTK47upjTHaB8Z6E6yyg-OP_mejYrVvl7L3xZalvW0mPrlxzoy_pjP1ufPPmCP8hMOvLA0vJ4KX-Smp2oDQJB1g5KinfYvgbIFE1fPG5ob_wruILiDIxNgcYllixtbQsV-ViiMKb1OdSMgewFypiaJFWENtB8d6VHEpuJh-ehXVp-8JjiKYbVTI5IP9n75Oc33PgkGyf4Sd7o5C7_PBGKEN1Rqp59uqk3ZnSgRxARp7McFgO-ySzpiWuYX1IjQJrQV5TatuNtqGpXRykCwWA2g0JHoecF-Rigt-uzA';
  useEffect(() => {
    const fetchSubreddits = async () => {
      try {
        const response = await fetch('https://oauth.reddit.com/subreddits/popular', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setGroups(data.data.children.map(child => child.data));
        } else {
          console.error('Erreur lors de la requête Reddit :', response.status, response.statusText);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des données :', error);
      }
    };
    
    fetchSubreddits();
    
  }, [token]);

  return (
    <View>
      
      <GroupList data={groups} />
    </View>
  );
};

export default SubRedditScreen;

import axios from 'axios';

export const fetchTechNews = async () => {
    try {
        const res = await axios.get('https://www.reddit.com/r/technology/hot.json?limit=5');
        console.log('Reddit Tech News fetched successfully');
        console.log(JSON.stringify(res.data, null, 2));
        return res.data;
    } catch (error) {
        console.error('Error fetching tech news:', error);
        throw error;
    }
};

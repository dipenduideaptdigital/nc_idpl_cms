import { pagesApi } from './pages';

// Include older records beyond the API's 100-page-record limit.
export async function getPublicWorkshopPages() {
  const workshops = [];
  let page = 1;
  let totalPages = 1;
  do {
    const response = await pagesApi.getPublicPages({ template: 'workshop-page', limit: 100, page });
    if (!Array.isArray(response.data)) throw new Error('Invalid workshop listing response');
    workshops.push(...response.data);
    totalPages = Number(response.meta?.totalPages) || 1;
    page += 1;
  } while (page <= totalPages);
  return workshops;
}

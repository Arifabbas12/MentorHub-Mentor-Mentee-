import AxiosInstances from ".";

const getMentorAvailability = async (mentorId, durationInMinutes) => {
  return await AxiosInstances.get(
    `/availability/${mentorId}?durationInMinutes=${durationInMinutes}`
  );
};

export default { getMentorAvailability };

export const asyncHandler = (controller) => {
    // This function is a wrapper for controller functions that handles asynchronous errors
    const wrapper =  async (req,res,next) => {
        try{
            await controller(req,res,next);
        } catch (error) {
            next(error);
        }
    }
    return wrapper;
}
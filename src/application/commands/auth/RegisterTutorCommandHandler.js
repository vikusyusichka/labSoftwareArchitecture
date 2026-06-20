class RegisterTutorCommandHandler {
    constructor({ userFactory, userRepository }) {
      this.userFactory = userFactory;
      this.userRepository = userRepository;
    }
  
    async execute(command) {
      const user = await this.userFactory.createTutor({
        email: command.email,
        password: command.password,
        fullName: command.fullName,
      });
  
      const savedUser = await this.userRepository.save(user);
  
      return { id: savedUser.id };
    }
  }
  
  module.exports = RegisterTutorCommandHandler;

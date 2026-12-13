pipeline{
    agent any
    environment {
        DOCKERHUB_CREDENTIALS = credentials('docker-id')
        DOCKER_IMAGE = "pradeepchouhan115/docker.repo:nodejs-demo-app.${BUILD_NUMBER}"
    }
    stages{
        stage{
            steps('Checkout Git Code'){
                script{
                    credentialsId: 'git-hub-id', 
                    url: 'https://github.com/chouhanpradeep720-ai/Nodejs-demo-app.git'
                }
            }
        }
        stage('Build Docker Image'){
            steps{
                script{
                  sh "docker build -t ${DOCKER_IMAGE} . "
                }
            }
            }
        stage('Docker Login and Push'){
            steps{
                script{
                    sh 'docker login -u ${DOCKERHUB_CREDENTIALS_USR} -p ${DOCKERHUB_CREDENTIALS_PSW}'
                    sh "docker push ${DOCKER_IMAGE}"
                }
            }
        }
        stage('Clean Docker Images'){
            steps {
                script {
                    sh "docker rmi ${DOCKER_IMAGE}"
                }
            }
        }
        stage('Clean Workspace') {
            steps {
                cleanWs()
            }
        }

        stage('Deploy to AWS EC2') {
            steps {
                withCredentials([
                sshUserPrivateKey(
                credentialsId: 'aws-ec2-key',
                keyFileVariable: 'SSH_KEY',
                usernameVariable: 'SSH_USER'
            ),
            string(
                credentialsId: 'ec2-host',
                variable: 'EC2_HOST'
            )
        ]) {
            sh """
                ssh -o StrictHostKeyChecking=no \
                    -i "$SSH_KEY" \
                    "$SSH_USER@$EC2_HOST" \
                    "
                    docker pull ${DOCKER_IMAGE}  &&
                    docker stop nodejs-demo-app || true
                    docker rm nodejs-demo-app || true
                    docker run -d \
                        --name nodejs-demo-app \
                        --restart unless-stopped \
                        -p 3000:3000 \
                       ${DOCKER_IMAGE}
                    "
            """
        }
    }  
    }
}
}


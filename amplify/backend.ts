import { defineBackend } from '@aws-amplify/backend';
import { PolicyStatement } from 'aws-cdk-lib/aws-iam';
import { AnyPrincipal } from 'aws-cdk-lib/aws-iam';

import * as s3 from 'aws-cdk-lib/aws-s3';
import * as iam from 'aws-cdk-lib/aws-iam';

import { auth } from './auth/resource';
import { data } from './data/resource';
import { storage } from './storage/resource';

const backend = defineBackend({
    auth,
    data,
    storage,
});

const bucket = backend.storage.resources.bucket;

//  Disable "Block Public Access" so the bucket can have a public policy
const cfnBucket = bucket.node.defaultChild as s3.CfnBucket;
cfnBucket.publicAccessBlockConfiguration = {
    blockPublicAcls: false,
    blockPublicPolicy: false,
    ignorePublicAcls: false,
    restrictPublicBuckets: false,
};

// Add a Public Read policy for your predictable path
bucket.addToResourcePolicy(
    new PolicyStatement({
        sid: 'AllowPublicReadOfProducts',
        effect: iam.Effect.ALLOW,
        principals: [new AnyPrincipal()],
        actions: ['s3:GetObject'],
        resources: [`${bucket.bucketArn}/products/*`], // This targets only the products folder
    })
);
